import { describe, expect, it } from 'vitest';
import { shouldAdopt } from '../../../scripts/registry-health/community-diff';

const delegated = new Set(['com', 'fr', 'za']);
const missing = (tld: string) => ({ tld, bucket: 'missing-tld' as const });

describe('shouldAdopt', () => {
  it('adopts a healthy missing TLD that IANA delegates', () => {
    expect(shouldAdopt(missing('za'), 'healthy', delegated)).toBe(true);
  });

  it('checks a second-level zone by its top-level label', () => {
    expect(shouldAdopt(missing('aeroport.fr'), 'healthy', delegated)).toBe(true);
  });

  // .doosan: retired, and its community entry points at another registry's server, which
  // answers notfound for nic.doosan
  it('never adopts on a notfound or a throttle alone', () => {
    expect(shouldAdopt(missing('za'), 'notfound-fp', delegated)).toBe(false);
    expect(shouldAdopt(missing('za'), 'throttled', delegated)).toBe(false);
  });

  it('never adopts a TLD IANA no longer delegates, even when healthy', () => {
    expect(shouldAdopt(missing('doosan'), 'healthy', delegated)).toBe(false);
    expect(shouldAdopt(missing('doosan'), 'notfound-fp', delegated)).toBe(false);
  });

  it('adopts nothing when the sweep is missing', () => {
    expect(shouldAdopt(missing('za'), 'healthy', new Set())).toBe(false);
  });

  it('never adopts a server-disagrees probe', () => {
    expect(shouldAdopt({ tld: 'za', bucket: 'server-disagrees' }, 'healthy', delegated)).toBe(
      false
    );
  });
});
