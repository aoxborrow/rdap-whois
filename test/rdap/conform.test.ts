// conformRdap: each way a server bends RFC 9083's shapes, as a server was seen sending it,
// and the recorded rdap.knetreg.cn answer through rdap() and lookup()
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { RdapWhois } from '../../src/client';
import { conformRdap, type RdapConformFixes } from '../../src/rdap/conform';
import type { RdapDomainResponse } from '../../src/rdap/types';

const KNETREG = 'fixtures/rdap/rdap.knetreg.cn___nic.xn--ses554g.json';
const knetreg = () => JSON.parse(readFileSync(KNETREG, 'utf8')) as Record<string, unknown>;

const conform = (response: Record<string, unknown>) => {
  const fixes: RdapConformFixes = new Set();
  return { data: conformRdap(response, fixes), fixes: [...fixes].sort() };
};

describe('conformRdap', () => {
  it('wraps a description sent as one string (rdap.knetreg.cn)', () => {
    const { data } = conform({
      entities: [
        {
          objectClassName: 'entity',
          remarks: [{ title: 'Data Policy', description: 'Redacted.' }],
        },
      ],
      notices: [{ description: ['one', 2, null, { x: 1 }] }],
    });
    expect(data).toEqual({
      entities: [
        {
          objectClassName: 'entity',
          remarks: [{ title: 'Data Policy', description: ['Redacted.'] }],
        },
      ],
      notices: [{ description: ['one', '2'] }],
    });
  });

  it('reads booleans sent as strings, in any case (rdap.knetreg.cn, rdap.alantron.com, rdap.webnames.ru)', () => {
    const { data, fixes } = conform({
      secureDNS: { delegationSigned: 'false', zoneSigned: ' TRUE ', maxSigLife: '604800' },
    });
    expect(data).toEqual({
      secureDNS: { delegationSigned: false, zoneSigned: true, maxSigLife: 604800 },
    });
    expect(fixes).toEqual(['delegationSigned coerced', 'maxSigLife coerced', 'zoneSigned coerced']);
  });

  it('drops a boolean or number it cannot read', () => {
    expect(
      conform({ secureDNS: { delegationSigned: 'signed', maxSigLife: '7 days' } }).data
    ).toEqual({
      secureDNS: {},
    });
  });

  it('reads DNSSEC numbers sent as strings (rdap.alantron.com)', () => {
    const { data } = conform({
      secureDNS: { dsData: [{ keyTag: '15053', algorithm: '8', digestType: '2', digest: 'AB' }] },
    });
    expect(data).toEqual({
      secureDNS: { dsData: [{ keyTag: 15053, algorithm: 8, digestType: 2, digest: 'AB' }] },
    });
  });

  it('wraps a link, remark or public ID sent as one object (rdap.oray.com, rdap.storkregistry.com, namejuice.com)', () => {
    const link = { rel: 'self', href: 'https://rdap.example/domain/example.com' };
    const { data, fixes } = conform({
      links: link,
      remarks: { description: ['x'] },
      publicIds: { type: 'IANA Registrar ID', identifier: '9999' },
    });
    expect(data).toEqual({
      links: [link],
      remarks: [{ description: ['x'] }],
      publicIds: [{ type: 'IANA Registrar ID', identifier: '9999' }],
    });
    expect(fixes).toEqual(['links wrapped', 'publicIds wrapped', 'remarks wrapped']);
  });

  it('wraps an hreflang or status sent as one string (instantdomains.com)', () => {
    expect(
      conform({ status: 'active', links: [{ href: 'https://x.example', hreflang: 'en' }] }).data
    ).toEqual({
      status: ['active'],
      links: [{ href: 'https://x.example', hreflang: ['en'] }],
    });
  });

  it('turns a handle or identifier sent as a number into a string (rdap.oray.com, rdapanchor.com)', () => {
    expect(
      conform({
        handle: 1234,
        entities: [{ handle: 7, publicIds: [{ type: 'IANA Registrar ID', identifier: 1556 }] }],
      }).data
    ).toEqual({
      handle: '1234',
      entities: [{ handle: '7', publicIds: [{ type: 'IANA Registrar ID', identifier: '1556' }] }],
    });
  });

  it('leaves out members sent as null (rdap.paknic.com, rdap.centralnic.com)', () => {
    const { data } = conform({
      handle: null,
      entities: null,
      links: [{ href: 'https://x.example', value: null }],
      secureDNS: { zoneSigned: null, maxSigLife: null, keyData: null },
    });
    expect(data).toEqual({ links: [{ href: 'https://x.example' }], secureDNS: {} });
  });

  it('drops an event with no action or no date (domains.zoho.com)', () => {
    const { data } = conform({
      events: [
        { eventAction: 'registration', eventDate: '2020-01-01T00:00:00Z' },
        { eventAction: 'last changed', eventDate: null },
        'expiration',
      ],
    });
    expect(data).toEqual({
      events: [{ eventAction: 'registration', eventDate: '2020-01-01T00:00:00Z' }],
    });
  });

  it('renames a member sent in another case (rdap.webnic.cc, rdap.alantron.com)', () => {
    const { data, fixes } = conform({
      nameServers: [{ objectClassName: 'nameserver', ldhName: 'ns1.example.com' }],
      events: [{ eventaction: 'expiration', eventdate: '2034-01-04T00:00:00Z' }],
    });
    expect(data).toEqual({
      nameservers: [{ objectClassName: 'nameserver', ldhName: 'ns1.example.com' }],
      events: [{ eventAction: 'expiration', eventDate: '2034-01-04T00:00:00Z' }],
    });
    expect(fixes).toContain('nameservers renamed');
    // the member under its own name wins, and the other is dropped
    expect(conform({ nameServers: [{}], nameservers: [] })).toEqual({
      data: { nameservers: [] },
      fixes: ['nameservers duplicate dropped'],
    });
  });

  it('leaves the names an answer is checked against as sent', () => {
    expect(conform({ ldhName: 12345, ldhname: 'other.example', unicodeName: null }).data).toEqual({
      ldhName: 12345,
      ldhname: 'other.example',
      unicodeName: null,
    });
  });

  it('stops conforming past a depth no RFC 9083 answer reaches, instead of throwing', () => {
    let deepest: Record<string, unknown> = { handle: 1 };
    const response: Record<string, unknown> = { entities: [deepest] };
    for (let level = 0; level < 10_000; level++) {
      const parent = { handle: 1, entities: [deepest] };
      deepest = parent;
      response.entities = [parent];
    }
    expect(() => conformRdap(response)).not.toThrow();
    expect((response.entities as Array<{ handle: unknown }>)[0].handle).toBe('1');
  });

  it('merges IP addresses sent as a list of objects (rdap.dns.pl)', () => {
    const { data } = conform({
      nameservers: [
        { ldhName: 'ns.example.pl', ipAddresses: [{ v4: ['192.0.2.1'] }, { v6: '2001:db8::1' }] },
      ],
    });
    expect(data).toEqual({
      nameservers: [
        { ldhName: 'ns.example.pl', ipAddresses: { v4: ['192.0.2.1'], v6: ['2001:db8::1'] } },
      ],
    });
  });

  it('files bare addresses by their form instead of dropping them', () => {
    expect(
      conform({ ipAddresses: ['192.0.2.1', '2001:db8::1', 7, 'ns1.example', 'foo:bar'] }).data
    ).toEqual({
      ipAddresses: { v4: ['192.0.2.1'], v6: ['2001:db8::1'] },
    });
    expect(conform({ ipAddresses: '192.0.2.1' }).data).toEqual({
      ipAddresses: { v4: ['192.0.2.1'] },
    });
  });

  it('leaves members RFC 9083 does not define as they are', () => {
    const redacted = [
      { name: { type: 'Registrant Name' }, reason: { description: 'Server policy' } },
    ];
    const vcardArray = ['vcard', [['version', {}, 'text', '4.0']]];
    expect(
      conform({ redacted, entities: [{ vcardArray, extra: null, name: 7, country: 1 }] }).data
    ).toEqual({
      redacted,
      entities: [{ vcardArray, extra: null, name: 7, country: 1 }],
    });
  });

  it('changes nothing in a conformant response', () => {
    const response = {
      rdapConformance: ['rdap_level_0'],
      objectClassName: 'domain',
      ldhName: 'example.com',
      secureDNS: {
        delegationSigned: true,
        dsData: [{ keyTag: 1, algorithm: 13, digestType: 2, digest: 'AA' }],
      },
      nameservers: [
        { objectClassName: 'nameserver', ldhName: 'a.example', ipAddresses: { v4: ['192.0.2.1'] } },
      ],
    };
    const { data, fixes } = conform(structuredClone(response));
    expect(data).toEqual(response);
    expect(fixes).toEqual([]);
  });

  it('conforms the recorded rdap.knetreg.cn answer', () => {
    const { data, fixes } = conform(knetreg());
    const domain = data as unknown as RdapDomainResponse;
    expect(domain.secureDNS.delegationSigned).toBe(false);
    for (const remark of domain.entities?.flatMap(entity => entity.remarks ?? []) ?? []) {
      expect(Array.isArray(remark.description)).toBe(true);
    }
    expect(fixes).toEqual(['delegationSigned coerced', 'description wrapped']);
  });
});

describe('an RDAP answer that bends the shapes', () => {
  const client = new RdapWhois({
    fetch: () =>
      Promise.resolve(
        new Response(readFileSync(KNETREG, 'utf8'), {
          headers: { 'Content-Type': 'application/rdap+json' },
        })
      ),
  });

  it('comes out of rdap() conformed', async () => {
    const [hop] = await client.rdap('nic.xn--ses554g', { server: 'https://rdap.knetreg.cn/' });
    expect(hop.status).toBe('found');
    const data = hop.data as RdapDomainResponse;
    expect(data.secureDNS.delegationSigned).toBe(false);
    expect(data.entities?.[0].remarks?.[0].description).toEqual([
      'The object does not contain all data due to lack of authorization.',
    ]);
  });

  it('gives the record what it says', async () => {
    const { record } = await client.lookup('nic.xn--ses554g');
    expect(record.dnssec).toBe(false);
    expect(record.nameservers).toEqual(['nswz1.knetreg.cn', 'nswz2.knetreg.cn']);
  });
});
