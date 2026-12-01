// Brings an RDAP response back to the shapes RFC 9083 gives its members, so the code that
// reads it, and the caller, can trust them. Some servers bend those shapes: a description as
// one string instead of a list, "false" as a string, a single link as an object instead of
// a list of one, a key tag as "15053", or null where a member should be left out.
//
// It runs on the response as it is parsed and changes it in place. A value it can turn into
// the right shape is turned; one it cannot is dropped, never thrown on. Only the members of
// RFC 9083's objects are touched, by name: an extension's own objects (redacted, vcardArray)
// are left as the server sent them. The names an answer is checked against (ldhName,
// unicodeName) are left alone too, so that check sees what the server sent.
import ipaddr from 'ipaddr.js';

// members that hold a list of objects, each one conformed in turn
const OBJECT_LISTS = new Set([
  'entities',
  'nameservers',
  'links',
  'events',
  'asEventActor',
  'notices',
  'remarks',
  'publicIds',
  'networks',
  'autnums',
  'dsData',
  'keyData',
  'variants',
  'variantNames',
  'domainSearchResults',
  'nameserverSearchResults',
  'entitySearchResults',
]);

// members that hold one object
const OBJECTS = new Set(['secureDNS', 'network']);

const STRING_LISTS = new Set([
  'rdapConformance',
  'status',
  'roles',
  'description',
  'hreflang',
  'relation',
]);

const STRINGS = new Set([
  'handle',
  'port43',
  'lang',
  'title',
  'type',
  'identifier',
  'eventAction',
  'eventActor',
  'eventDate',
  'value',
  'rel',
  'href',
  'media',
  'digest',
  'publicKey',
  'idnTable',
  'startAddress',
  'endAddress',
  'ipVersion',
  'parentHandle',
]);

const BOOLEANS = new Set(['zoneSigned', 'delegationSigned']);

const NUMBERS = new Set(['maxSigLife', 'keyTag', 'algorithm', 'digestType', 'flags', 'protocol']);

// how deep in nested objects members are conformed. RFC 9083 nests a few levels; a body
// nested deeper than this is left as it is below it, rather than overflow the stack
const MAX_DEPTH = 32;

// the members above by their lower-case names, to find one a server sent in another case
// ("nameServers", "eventdate")
const CANONICAL = new Map(
  [
    ...OBJECT_LISTS,
    ...OBJECTS,
    ...STRING_LISTS,
    ...STRINGS,
    ...BOOLEANS,
    ...NUMBERS,
    'ipAddresses',
  ].map(name => [name.toLowerCase(), name])
);

type Bag = Record<string, unknown>;

const isBag = (value: unknown): value is Bag =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

// what was changed, one entry per member and kind of change ("description wrapped",
// "delegationSigned coerced", "title dropped"), for a caller counting what servers needed
export type RdapConformFixes = Set<string>;

const asObject = (value: unknown): Bag | undefined => (isBag(value) ? value : undefined);

function asString(value: unknown): string | undefined {
  if (typeof value === 'string') return value;
  if (typeof value === 'number' && Number.isFinite(value)) return String(value);
  return undefined;
}

function asBoolean(value: unknown): boolean | undefined {
  if (typeof value === 'boolean') return value;
  if (typeof value !== 'string') return undefined;
  const text = value.trim().toLowerCase();
  return text === 'true' ? true : text === 'false' ? false : undefined;
}

function asNumber(value: unknown): number | undefined {
  if (typeof value === 'number') return Number.isFinite(value) ? value : undefined;
  if (typeof value !== 'string' || !/^\s*-?\d+\s*$/.test(value)) return undefined;
  return Number(value);
}

// the list a member should hold: a lone value becomes a list of one, and each item is
// turned into the right kind or dropped. Null is no list at all
function asList<T>(
  key: string,
  value: unknown,
  item: (value: unknown) => T | undefined,
  fixes?: RdapConformFixes
): T[] | undefined {
  if (value === null || value === undefined) return undefined;
  if (!Array.isArray(value)) fixes?.add(`${key} wrapped`);
  const kept: T[] = [];
  for (const entry of Array.isArray(value) ? (value as unknown[]) : [value]) {
    const turned = item(entry);
    if (turned === undefined) fixes?.add(`${key} item dropped`);
    else if (turned !== entry) fixes?.add(`${key} item coerced`);
    if (turned !== undefined) kept.push(turned);
  }
  return kept;
}

// an object's IP addresses as { v4: [...], v6: [...] }. Some servers send a list of objects,
// each with one family's addresses. An address sent bare is filed by its family, and a bare
// string that is not an address is dropped
function bareAddress(item: string): Bag[] {
  if (ipaddr.IPv4.isValidFourPartDecimal(item)) return [{ v4: [item] }];
  if (ipaddr.IPv6.isValid(item)) return [{ v6: [item] }];
  return [];
}

function asIpAddresses(value: unknown, fixes?: RdapConformFixes): Bag | undefined {
  const parts = (Array.isArray(value) ? (value as unknown[]) : [value]).flatMap(item =>
    typeof item === 'string' ? bareAddress(item) : isBag(item) ? [item] : []
  );
  if (!parts.length) return undefined;
  if (!isBag(value)) fixes?.add('ipAddresses merged');
  const merged: Bag = {};
  for (const family of ['v4', 'v6']) {
    const lists = parts.map(part => asList(`ipAddresses.${family}`, part[family], asString, fixes));
    if (lists.some(list => list !== undefined)) merged[family] = lists.flatMap(list => list ?? []);
  }
  return merged;
}

// an event says nothing without what happened and when
const isEvent = (event: Bag): boolean =>
  typeof event.eventAction === 'string' && typeof event.eventDate === 'string';

// the member turned into its RFC 9083 shape, or undefined when it cannot be. Members this
// does not know are given back as they are
function conformMember(
  key: string,
  value: unknown,
  depth: number,
  fixes?: RdapConformFixes
): unknown {
  if (OBJECT_LISTS.has(key)) {
    const list = asList(key, value, asObject, fixes);
    list?.forEach(item => conformObject(item, depth + 1, fixes));
    if (key !== 'events' && key !== 'asEventActor') return list;
    const events = list?.filter(isEvent);
    if (events && events.length < list!.length) fixes?.add(`${key} item dropped`);
    return events;
  }
  if (OBJECTS.has(key)) {
    if (isBag(value)) conformObject(value, depth + 1, fixes);
    return asObject(value);
  }
  if (key === 'ipAddresses') return asIpAddresses(value, fixes);
  if (STRING_LISTS.has(key)) return asList(key, value, asString, fixes);
  if (STRINGS.has(key)) return asString(value);
  if (BOOLEANS.has(key)) return asBoolean(value);
  if (NUMBERS.has(key)) return asNumber(value);
  return value;
}

function conformObject(bag: Bag, depth: number, fixes?: RdapConformFixes): void {
  if (depth > MAX_DEPTH) return;
  for (const sent of Object.keys(bag)) {
    let key = sent;
    const canonical = CANONICAL.get(sent.toLowerCase());
    if (canonical && canonical !== sent) {
      // a member in another case takes its own name, unless the server sent that too, which wins
      const taken = canonical in bag;
      if (!taken) bag[canonical] = bag[sent];
      delete bag[sent];
      fixes?.add(`${canonical} ${taken ? 'duplicate dropped' : 'renamed'}`);
      if (taken) continue;
      key = canonical;
    }
    const value = bag[key];
    const next = conformMember(key, value, depth, fixes);
    if (next === undefined) {
      delete bag[key];
      fixes?.add(`${key} dropped`);
    } else if (next !== value) {
      bag[key] = next;
      if (typeof next !== 'object') fixes?.add(`${key} coerced`);
    }
  }
}

// conform an RDAP response in place and give it back. `fixes` collects what was changed
export function conformRdap<T>(response: T, fixes?: RdapConformFixes): T {
  if (isBag(response)) conformObject(response, 0, fixes);
  return response;
}
