import { describe, expect, it } from 'vitest';
import { adoptable } from '../../../scripts/registry-health/adoption';

const delegated = new Set(['com', 'fr', 'za']);

describe('adoptable', () => {
  it('adopts a healthy server for a TLD IANA delegates', () => {
    expect(adoptable('za', 'healthy', delegated)).toBe(true);
  });

  it('checks a second-level zone by its top-level label', () => {
    expect(adoptable('aeroport.fr', 'healthy', delegated)).toBe(true);
  });

  // .doosan: retired, and its community entry points at another registry's server, which
  // answers notfound for nic.doosan
  it('never adopts on a notfound or a throttle alone', () => {
    expect(adoptable('za', 'notfound-fp', delegated)).toBe(false);
    expect(adoptable('za', 'throttled', delegated)).toBe(false);
  });

  it('never adopts a TLD IANA no longer delegates, even when healthy', () => {
    expect(adoptable('doosan', 'healthy', delegated)).toBe(false);
    expect(adoptable('doosan', 'notfound-fp', delegated)).toBe(false);
  });

  it('adopts nothing when there is no sweep', () => {
    expect(adoptable('za', 'healthy', new Set())).toBe(false);
  });
});
