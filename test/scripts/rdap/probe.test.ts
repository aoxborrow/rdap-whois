// classifyRdap: a healthy answer lists what the library had to conform, for the registry-health report
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { classifyRdap } from '../../../scripts/rdap/probe/rdap-probe';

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
});
