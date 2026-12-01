// The rule for writing a community-list server into the whois discovered layer, shared by
// the two lanes that do it: the community diff (TLDs we don't route) and whois:discover
// (replacements for TLDs whose server went dead).
//
// A live server is not enough. A notfound for nic.<tld> or a throttle is a server answering
// for some other zone as readily as for this one (a retired TLD's community entry pointing
// at a sibling registry), and that would route lookups to a server that calls every name
// available. So adopt only on a healthy answer, and only for a zone whose top-level label
// IANA still delegates
import { existsSync, readFileSync } from 'node:fs';
import { HEALTH_DIR } from '../lib/paths';

export function adoptable(zone: string, classification: string, delegated: ReadonlySet<string>) {
  return classification === 'healthy' && delegated.has(zone.split('.').pop()!);
}

// every TLD in the IANA root zone list as of the last sweep (whois:update-tlds, which the
// weekly run calls first), failed lookups included. No sweep, nothing delegated
export function loadDelegated(): Set<string> {
  const file = `${HEALTH_DIR}iana-sweep.json`;
  if (!existsSync(file)) return new Set();
  const sweep = JSON.parse(readFileSync(file, 'utf8')) as { entries?: object; failed?: object };
  return new Set([...Object.keys(sweep.entries ?? {}), ...Object.keys(sweep.failed ?? {})]);
}
