// classifyRdap: a healthy answer lists what the library had to conform, for the registry-health report
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { classifyRdap } from '../../../scripts/rdap/probe/rdap-probe';
import { RDAP_THROTTLED_CONFORMANT } from '../../../scripts/whois/decide';

describe('classifyRdap', () => {
  it('lists what a healthy answer needed conforming', () => {
    const body = readFileSync('fixtures/rdap/rdap.knetreg.cn___nic.xn--ses554g.json', 'utf8');
    expect(classifyRdap(200, body)).toEqual({
      classification: 'healthy',
      detail: undefined,
      conformed: ['delegationSigned coerced', 'description wrapped'],
    });
  });

  it('lists nothing for a conformant answer', () => {
    const body = JSON.stringify({
      rdapConformance: ['rdap_level_0'],
      errorCode: 404,
      title: 'Not Found',
    });
    expect(classifyRdap(404, body)).toEqual({
      classification: 'healthy',
      detail: '404 (conformant no-such-object)',
    });
  });

  it('tells an RDAP 429 from a 429 page that is not RDAP', () => {
    const body = JSON.stringify({
      rdapConformance: ['rdap_level_0'],
      errorCode: 429,
      title: 'Too Many Requests',
    });
    expect(classifyRdap(429, body)).toEqual({
      classification: 'throttled',
      detail: RDAP_THROTTLED_CONFORMANT,
    });
    expect(classifyRdap(429, '<html>Too Many Requests</html>')).toEqual({
      classification: 'throttled',
      detail: '429 non-conformant',
    });
  });
});
