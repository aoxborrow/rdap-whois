# Registry health report (whois lane)

Probed 1271 whois servers; 200 dead-candidate, 245 refused (an error page instead of a record).

## 🟠 Moat outages (39, 15 ccTLD, none new)

Dead whois with NO RDAP fallback (down ≥14d) — these TLDs are unlookupable. Never auto-nulled. Only an outage the last committed report did not list turns the build red.

- **ac.za** → whois.ac.za (dead 147d, ×12) — Could not connect to whois.ac.za:43: host unreachable
- **alt.za** → whois.alt.za (dead 147d, ×12) — Could not connect to whois.alt.za:43: host unreachable
- **bentley** → whois.nic.bentley (dead 147d, ×12) — Could not connect to whois.nic.bentley:43: host unreachable
- **cf** → whois.dot.cf (dead 147d, ×12) — Could not connect to whois.dot.cf:43: host unreachable
- **dunlop** → whois.nic.dunlop (dead 147d, ×12) — Could not connect to whois.nic.dunlop:43: host unreachable
- **edu.cn** → whois.edu.cn (dead 147d, ×12) — Could not connect to whois.edu.cn:43: host unreachable
- **edu.ru** → whois.informika.ru (dead 147d, ×12) — Timed out waiting for the proxy to connect to whois.informika.ru:43
- **es** → whois.nic.es (dead 133d, ×8) — Timed out waiting for the proxy to connect to whois.nic.es:43
- **eu.org** → whois.eu.org (dead 147d, ×12) — Timed out waiting for the proxy to connect to whois.eu.org:43
- **goo** → whois.nic.gmo (dead 98d, ×6) — Timed out waiting for the proxy to connect to whois.nic.gmo:43
- **gov.za** → whois.gov.za (dead 98d, ×6) — Timed out waiting for the proxy to connect to whois.gov.za:43
- **gp** → whois.nic.gp (dead 147d, ×12) — Timed out waiting for the proxy to connect to whois.nic.gp:43
- **helsinki** → whois.nic.helsinki (dead 98d, ×6) — Could not connect to whois.nic.helsinki:43: host unreachable
- **hm** → whois.registry.hm (dead 147d, ×12) — Could not connect to whois.registry.hm:43: host unreachable
- **iq** → whois.cmc.iq (dead 147d, ×12) — Could not connect to whois.cmc.iq:43: host unreachable
- **juniper** → whois.nic.juniper (dead 98d, ×6) — Could not connect to whois.nic.juniper:43: host unreachable
- **lancaster** → whois.nic.lancaster (dead 147d, ×12) — Could not connect to whois.nic.lancaster:43: host unreachable
- **lk** → whois.nic.lk (dead 147d, ×12) — Timed out waiting for the proxy to connect to whois.nic.lk:43
- **mt** → whois.nic.org.mt (dead 147d, ×12) — Could not connect to whois.nic.org.mt:43: host unreachable
- **pf** → whois.registry.pf (dead 147d, ×12) — Timed out waiting for the proxy to connect to whois.registry.pf:43
- **ps** → whois.pnina.ps (dead 147d, ×12) — Could not connect to whois.pnina.ps:43: host unreachable
- **pt** → whois.dns.pt (dead 21d, ×4) — Timed out waiting for the proxy to connect to whois.dns.pt:43
- **redstone** → whois.nic.redstone (dead 147d, ×12) — Could not connect to whois.nic.redstone:43: host unreachable
- **sb** → whois.nic.net.sb (dead 28d, ×5) — Timed out waiting for the proxy to connect to whois.nic.net.sb:43
- **sy** → whois.tld.sy (dead 98d, ×6) — Could not connect to whois.tld.sy:43: host unreachable
- **tk** → whois.dot.tk (dead 147d, ×12) — Timed out waiting for the proxy to connect to whois.dot.tk:43
- **tl** → whois.nic.tl (dead 28d, ×5) — Timed out waiting for the proxy to connect to whois.nic.tl:43
- **uk.co** → whois.uk.co (dead 147d, ×12) — Could not connect to whois.uk.co:43: host unreachable
- **uy** → whois.nic.org.uy (dead 147d, ×12) — Timed out waiting for the proxy to connect to whois.nic.org.uy:43
- **wolterskluwer** → whois.nic.wolterskluwer (dead 147d, ×12) — Could not connect to whois.nic.wolterskluwer:43: host unreachable
- **xn--fzc2c9e2c** → whois.nic.lk (dead 147d, ×12) — Timed out waiting for the proxy to connect to whois.nic.lk:43
- **xn--l1acc** → whois.mn (dead 147d, ×12) — Timed out waiting for the proxy to connect to whois.mn:43
- **xn--mgbtx2b** → whois.cmc.iq (dead 147d, ×12) — Could not connect to whois.cmc.iq:43: host unreachable
- **xn--ogbpf8fl** → whois.tld.sy (dead 98d, ×6) — Could not connect to whois.tld.sy:43: host unreachable
- **xn--wgbh1c** → whois.dotmasr.eg (dead 147d, ×12) — Could not connect to whois.dotmasr.eg:43: host unreachable
- **xn--xkc2al3hye2a** → whois.nic.lk (dead 147d, ×12) — Timed out waiting for the proxy to connect to whois.nic.lk:43
- **xn--ygbi2ammx** → whois.pnina.ps (dead 147d, ×12) — Could not connect to whois.pnina.ps:43: host unreachable
- **za.net** → whois.za.net (dead 147d, ×12) — Could not connect to whois.za.net:43: host unreachable
- **za.org** → whois.za.org (dead 147d, ×12) — Could not connect to whois.za.org:43: host unreachable

## 🟡 Moat watch (3, 2 ccTLD)

Dead whois with NO RDAP, down <14d — red if they persist. Never nulled.

- jo → whois.nic.net.jo (dead 6d, ×1) — Timed out waiting for the proxy to connect to whois.nic.net.jo:43
- nc → whois.nc (dead 12d, ×2) — Timed out waiting for the proxy to connect to whois.nc:43
- priv.at → whois.nic.priv.at (dead 6d, ×1) — Timed out waiting for the proxy to connect to whois.nic.priv.at:43

## Phase-outs applied (45)

Routed to null (dead ≥45d + ≥4 failed probes + IANA dropped the line + working RDAP):

- **bridgestone** → ~~whois.nic.bridgestone~~ null (dead 98d, ×6)
- **brother** → ~~whois.nic.brother~~ null (dead 98d, ×6)
- **canon** → ~~whois.nic.canon~~ null (dead 98d, ×6)
- **datsun** → ~~whois.nic.gmo~~ null (dead 98d, ×6)
- **dnp** → ~~whois.nic.dnp~~ null (dead 98d, ×6)
- **epson** → ~~whois.nic.epson~~ null (dead 98d, ×6)
- **firestone** → ~~whois.nic.firestone~~ null (dead 98d, ×6)
- **fujitsu** → ~~whois.nic.gmo~~ null (dead 98d, ×6)
- **gmo** → ~~whois.nic.gmo~~ null (dead 98d, ×6)
- **goldpoint** → ~~whois.nic.goldpoint~~ null (dead 98d, ×6)
- **hisamitsu** → ~~whois.nic.gmo~~ null (dead 98d, ×6)
- **hitachi** → ~~whois.nic.gmo~~ null (dead 98d, ×6)
- **honda** → ~~whois.nic.honda~~ null (dead 98d, ×6)
- **hyundai** → ~~whois.nic.hyundai~~ null (dead 98d, ×6)
- **infiniti** → ~~whois.nic.gmo~~ null (dead 98d, ×6)
- **jcb** → ~~whois.nic.gmo~~ null (dead 98d, ×6)
- **kddi** → ~~whois.nic.kddi~~ null (dead 98d, ×6)
- **kia** → ~~whois.nic.kia~~ null (dead 98d, ×6)
- **komatsu** → ~~whois.nic.komatsu~~ null (dead 98d, ×6)
- **kyoto** → ~~whois.nic.kyoto~~ null (dead 98d, ×6)
- **lexus** → ~~whois.nic.lexus~~ null (dead 98d, ×6)
- **lotte** → ~~whois.nic.lotte~~ null (dead 98d, ×6)
- **mitsubishi** → ~~whois.nic.gmo~~ null (dead 98d, ×6)
- **nagoya** → ~~whois.nic.nagoya~~ null (dead 98d, ×6)
- **nec** → ~~whois.nic.nec~~ null (dead 98d, ×6)
- **nhk** → ~~whois.nic.nhk~~ null (dead 98d, ×6)
- **nico** → ~~whois.nic.nico~~ null (dead 98d, ×6)
- **nissan** → ~~whois.nic.gmo~~ null (dead 98d, ×6)
- **okinawa** → ~~whois.nic.okinawa~~ null (dead 98d, ×6)
- **otsuka** → ~~whois.nic.otsuka~~ null (dead 98d, ×6)
- **panasonic** → ~~whois.nic.gmo~~ null (dead 98d, ×6)
- **playstation** → ~~whois.nic.playstation~~ null (dead 98d, ×6)
- **ricoh** → ~~whois.nic.ricoh~~ null (dead 98d, ×6)
- **ryukyu** → ~~whois.nic.ryukyu~~ null (dead 98d, ×6)
- **sharp** → ~~whois.nic.gmo~~ null (dead 98d, ×6)
- **shop** → ~~whois.nic.shop~~ null (dead 98d, ×6)
- **softbank** → ~~whois.nic.softbank~~ null (dead 98d, ×6)
- **sony** → ~~whois.nic.sony~~ null (dead 98d, ×6)
- **suzuki** → ~~whois.nic.suzuki~~ null (dead 98d, ×6)
- **tokyo** → ~~whois.nic.tokyo~~ null (dead 98d, ×6)
- **toray** → ~~whois.nic.toray~~ null (dead 98d, ×6)
- **toshiba** → ~~whois.nic.toshiba~~ null (dead 98d, ×6)
- **toyota** → ~~whois.nic.toyota~~ null (dead 98d, ×6)
- **yodobashi** → ~~whois.nic.gmo~~ null (dead 98d, ×6)
- **yokohama** → ~~whois.nic.yokohama~~ null (dead 98d, ×6)

## Phase-out candidates (282)

Dead/failing but not yet phased out:

- academy → whois.nic.academy (dead 28d, ×5) — dead only 28d (<45d)
- accountants → whois.nic.accountants (dead 28d, ×5) — dead only 28d (<45d)
- actor → whois.nic.actor (dead 28d, ×5) — dead only 28d (<45d)
- agency → whois.nic.agency (dead 28d, ×5) — dead only 28d (<45d)
- airforce → whois.nic.airforce (dead 28d, ×5) — dead only 28d (<45d)
- apartments → whois.nic.apartments (dead 28d, ×5) — dead only 28d (<45d)
- archi → whois.nic.archi (dead 28d, ×5) — dead only 28d (<45d)
- army → whois.nic.army (dead 28d, ×5) — dead only 28d (<45d)
- associates → whois.nic.associates (dead 28d, ×5) — dead only 28d (<45d)
- attorney → whois.nic.attorney (dead 28d, ×5) — dead only 28d (<45d)
- auction → whois.nic.auction (dead 28d, ×5) — dead only 28d (<45d)
- band → whois.nic.band (dead 28d, ×5) — dead only 28d (<45d)
- bargains → whois.nic.bargains (dead 28d, ×5) — dead only 28d (<45d)
- bbc → whois.nic.bbc (dead 147d, ×12) — IANA still lists a whois server
- bet → whois.nic.bet (dead 28d, ×5) — dead only 28d (<45d)
- bike → whois.nic.bike (dead 28d, ×5) — dead only 28d (<45d)
- bingo → whois.nic.bingo (dead 28d, ×5) — dead only 28d (<45d)
- bio → whois.nic.bio (dead 28d, ×5) — dead only 28d (<45d)
- black → whois.nic.black (dead 28d, ×5) — dead only 28d (<45d)
- blue → whois.nic.blue (dead 28d, ×5) — dead only 28d (<45d)
- boutique → whois.nic.boutique (dead 28d, ×5) — dead only 28d (<45d)
- broker → whois.nic.broker (dead 28d, ×5) — dead only 28d (<45d)
- builders → whois.nic.builders (dead 28d, ×5) — dead only 28d (<45d)
- business → whois.nic.business (dead 28d, ×5) — dead only 28d (<45d)
- cab → whois.nic.cab (dead 28d, ×5) — dead only 28d (<45d)
- cafe → whois.nic.cafe (dead 28d, ×5) — dead only 28d (<45d)
- camera → whois.nic.camera (dead 28d, ×5) — dead only 28d (<45d)
- camp → whois.nic.camp (dead 28d, ×5) — dead only 28d (<45d)
- capital → whois.nic.capital (dead 28d, ×5) — dead only 28d (<45d)
- cards → whois.nic.cards (dead 28d, ×5) — dead only 28d (<45d)
- care → whois.nic.care (dead 28d, ×5) — dead only 28d (<45d)
- careers → whois.nic.careers (dead 28d, ×5) — dead only 28d (<45d)
- cash → whois.nic.cash (dead 28d, ×5) — dead only 28d (<45d)
- casino → whois.nic.casino (dead 28d, ×5) — dead only 28d (<45d)
- catering → whois.nic.catering (dead 28d, ×5) — dead only 28d (<45d)
- center → whois.nic.center (dead 28d, ×5) — dead only 28d (<45d)
- chat → whois.nic.chat (dead 28d, ×5) — dead only 28d (<45d)
- cheap → whois.nic.cheap (dead 28d, ×5) — dead only 28d (<45d)
- church → whois.nic.church (dead 28d, ×5) — dead only 28d (<45d)
- circle → whois.nic.circle (dead 28d, ×5) — dead only 28d (<45d)
- city → whois.nic.city (dead 28d, ×5) — dead only 28d (<45d)
- claims → whois.nic.claims (dead 28d, ×5) — dead only 28d (<45d)
- cleaning → whois.nic.cleaning (dead 28d, ×5) — dead only 28d (<45d)
- clinic → whois.nic.clinic (dead 28d, ×5) — dead only 28d (<45d)
- clothing → whois.nic.clothing (dead 28d, ×5) — dead only 28d (<45d)
- coach → whois.nic.coach (dead 28d, ×5) — dead only 28d (<45d)
- codes → whois.nic.codes (dead 28d, ×5) — dead only 28d (<45d)
- coffee → whois.nic.coffee (dead 28d, ×5) — dead only 28d (<45d)
- community → whois.nic.community (dead 28d, ×5) — dead only 28d (<45d)
- company → whois.nic.company (dead 28d, ×5) — dead only 28d (<45d)
- computer → whois.nic.computer (dead 28d, ×5) — dead only 28d (<45d)
- condos → whois.nic.condos (dead 28d, ×5) — dead only 28d (<45d)
- construction → whois.nic.construction (dead 28d, ×5) — dead only 28d (<45d)
- consulting → whois.nic.consulting (dead 28d, ×5) — dead only 28d (<45d)
- contact → whois.nic.contact (dead 28d, ×5) — dead only 28d (<45d)
- contractors → whois.nic.contractors (dead 28d, ×5) — dead only 28d (<45d)
- cool → whois.nic.cool (dead 28d, ×5) — dead only 28d (<45d)
- coupons → whois.nic.coupons (dead 28d, ×5) — dead only 28d (<45d)
- credit → whois.nic.credit (dead 28d, ×5) — dead only 28d (<45d)
- creditcard → whois.nic.creditcard (dead 28d, ×5) — dead only 28d (<45d)
- …and 222 more (see decisions.json)

## Unhealthy routes (248)

Routes pointing at servers that answered oddly (suspect/error) or with an error page instead of a record (refused) — worth a look:

- academy → whois.nic.academy [refused] — error page: TLD is not supported.
- accountants → whois.nic.accountants [refused] — error page: TLD is not supported.
- actor → whois.nic.actor [refused] — error page: TLD is not supported.
- agency → whois.nic.agency [refused] — error page: TLD is not supported.
- airforce → whois.nic.airforce [refused] — error page: TLD is not supported.
- apartments → whois.nic.apartments [refused] — error page: TLD is not supported.
- army → whois.nic.army [refused] — error page: TLD is not supported.
- associates → whois.nic.associates [refused] — error page: TLD is not supported.
- attorney → whois.nic.attorney [refused] — error page: TLD is not supported.
- auction → whois.nic.auction [refused] — error page: TLD is not supported.
- band → whois.nic.band [refused] — error page: TLD is not supported.
- bargains → whois.nic.bargains [refused] — error page: TLD is not supported.
- bike → whois.nic.bike [refused] — error page: TLD is not supported.
- bingo → whois.nic.bingo [refused] — error page: TLD is not supported.
- boutique → whois.nic.boutique [refused] — error page: TLD is not supported.
- broker → whois.nic.broker [refused] — error page: TLD is not supported.
- builders → whois.nic.builders [refused] — error page: TLD is not supported.
- business → whois.nic.business [refused] — error page: TLD is not supported.
- cab → whois.nic.cab [refused] — error page: TLD is not supported.
- cafe → whois.nic.cafe [refused] — error page: TLD is not supported.
- camera → whois.nic.camera [refused] — error page: TLD is not supported.
- camp → whois.nic.camp [refused] — error page: TLD is not supported.
- capital → whois.nic.capital [refused] — error page: TLD is not supported.
- cards → whois.nic.cards [refused] — error page: TLD is not supported.
- care → whois.nic.care [refused] — error page: TLD is not supported.
- careers → whois.nic.careers [refused] — error page: TLD is not supported.
- cash → whois.nic.cash [refused] — error page: TLD is not supported.
- casino → whois.nic.casino [refused] — error page: TLD is not supported.
- catering → whois.nic.catering [refused] — error page: TLD is not supported.
- center → whois.nic.center [refused] — error page: TLD is not supported.

## Throttling seen (19)

Servers that throttled a probe, the runs they did it in, and the limit the library applied (`published` = from data/limits.json):

- whois.nic.ch (whois) ×4, last 2026-12-08 — 1 in flight, 1000 ms apart, published
- whois.nic.li (whois) ×4, last 2026-12-08 — 1 in flight, 1000 ms apart, published
- rdap.gomontenegrodomains.com (rdap) ×2, last 2026-12-08 — 2 in flight, 250 ms apart
- rdap.routing.net (rdap) ×2, last 2026-12-08 — 2 in flight, 250 ms apart
- rdap.networksolutions.com (rdap) ×1, last 2026-12-08 — 2 in flight, 250 ms apart
- iregister.rdap.tucows.com (rdap) ×1, last 2026-12-01 — 2 in flight, 250 ms apart
- rdap.bluerazor.com (rdap) ×1, last 2026-12-01 — 2 in flight, 250 ms apart
- rdap.gochinadomains.com (rdap) ×1, last 2026-12-01 — 2 in flight, 250 ms apart
- rdap.namemart.com (rdap) ×1, last 2026-12-01 — 2 in flight, 250 ms apart
- whois.meshdigital.com (whois) ×2, last 2026-12-01 — 2 in flight, 250 ms apart
- whois.godaddy.com (whois) ×1, last 2026-12-01 — 2 in flight, 250 ms apart
- rdap.gmoregistry.net (rdap) ×2, last 2026-12-01 — 2 in flight, 250 ms apart
- easydns.rdap.tucows.com (rdap) ×1, last 2026-11-27 — 2 in flight, 250 ms apart
- rdap.gocanadadomains.com (rdap) ×2, last 2026-11-27 — 2 in flight, 250 ms apart
- whois.bluerazor.com (whois) ×1, last 2026-11-27 — 2 in flight, 250 ms apart
- whois.wildwestdomains.com (whois) ×1, last 2026-11-27 — 2 in flight, 250 ms apart
- rdap.123-reg.co.uk (rdap) ×1, last 2026-11-27 — 2 in flight, 250 ms apart
- rdap.gofrancedomains.com (rdap) ×1, last 2026-11-27 — 2 in flight, 250 ms apart
- whois.goaustraliadomains.com (whois) ×1, last 2026-11-27 — 2 in flight, 250 ms apart

## Parser regression

1400 fixtures, 100.0% parse clean; 0 top-100 regression(s).

## Oracle cross-check

- corpus: 2884 response(s) vs whoiser+likexian+weppos — 241 we-missing, 306 value-mismatch, 838 we-extra (424 groups)
- live sample: 11 response(s) vs whoiser+likexian+weppos+rdap — 9 we-missing, 1 value-mismatch, 3 we-extra (13 groups)

_No new divergence groups — all current differences previously reviewed._

## Community server-list diff

- debian/whois: 1421 TLDs — 134 missing-tld, 70 server-disagrees, 28 we-only
- weppos/whois: 1320 TLDs — 206 missing-tld, 219 server-disagrees, 201 we-only

Probe-verified additions to the discovered layer (1):
- **za** → whois.nic.za

New divergences since last review (6):
- debian/whois|missing-tld|fj
- debian/whois|server-disagrees|gf
- debian/whois|server-disagrees|mq
- weppos/whois|missing-tld|fj
- weppos/whois|server-disagrees|gf
- weppos/whois|server-disagrees|mq

## Registrars

3324 accredited registrars (registry-health/registrars.json): 3320 with an RDAP base, 2384 with a known WHOIS server, 2384 both, 4 neither.

- Healthy: 3219 by RDAP, 2274 by WHOIS, 3239 by either
- RDAP bases (475): 386 healthy, 52 suspect, 34 dead-candidate, 3 throttled
- WHOIS servers (281): 178 healthy, 76 dead-candidate, 17 notfound-fp, 7 suspect, 3 refused
- Parsed: 172 of the 172 WHOIS servers that answered with a record (2268 of 2268 registrars) gave at least 7 of the record's core fields
- Probed in 195s

Answered with a notice instead of a record (6), worth a notfound, throttle or refusal pattern:

- grs-whois.aliyun.com: `Allow only queries : com,net,cc,tv`
- whois.global-village.de: `For thick registries use the web whois http://whois.global-village.de`
- whois.infomaniak.com: `There is no match for this domain name.`
- whois.names4ever.com: `No whois information found. We are not the registrar of record for this domain name.`
- whois.register.eu: `RESTRICTED - ICANN prohohibited domain name.`
- whois.xtom.com: `NOTICE: In accordance with ICANN compliance policies, our whois server has been discontinued. Please use the RDAP protoc`

RDAP bases whose answer needed conforming to RFC 9083's shapes (24):

- https://rdap.webnames.ru/rdap/ (2 registrars): description wrapped, zoneSigned coerced
- https://domains.zoho.com/rdap/v1/ (1 registrar): eventDate dropped, events item dropped
- https://dp.boterosolutions.com/ (1 registrar): description wrapped, handle coerced, identifier coerced, remarks wrapped
- https://instantdomains.com/services/rdap/ (1 registrar): hreflang wrapped
- https://namejuice.com/rdap/ (1 registrar): remarks wrapped
- https://rdap.007names.net/ (1 registrar): nameserverSearchResults dropped
- https://rdap.alantron.com/ (1 registrar): algorithm coerced, delegationSigned coerced, digestType coerced, eventAction renamed, eventDate renamed, keyTag coerced, nameservers renamed
- https://rdap.cm-tech-reg.com/ (1 registrar): href dropped
- https://rdap.domainipr.net/rdap/ (1 registrar): rdapConformance wrapped
- https://rdap.domainit.com/ (1 registrar): delegationSigned coerced
- https://rdap.ksdom.kr/ (1 registrar): nameservers item dropped, nameservers wrapped, status wrapped
- https://rdap.netzone.ch/ (1 registrar): href dropped
- https://rdap.oray.com/ (1 registrar): handle coerced, identifier coerced, links wrapped
- https://rdap.paknic.com/ (1 registrar): entities dropped, eventActor dropped, handle dropped, keyData dropped, links dropped, maxSigLife dropped, publicIds dropped, remarks dropped, title dropped, type dropped, zoneSigned dropped
- https://rdap.peoplebrowsr.com/ (1 registrar): href dropped
- https://rdap.regne.net/ (1 registrar): href dropped
- https://rdap.storkregistry.com/ (1 registrar): description wrapped, links wrapped, publicIds wrapped
- https://rdap.taku.com/ (1 registrar): href dropped
- https://rdap.webnic.cc/ (1 registrar): nameservers renamed
- https://rdap.your-server.de/ (1 registrar): href dropped
- https://rdapanchor.com/ (1 registrar): handle coerced
- https://whois.oxygen.nyc/ (1 registrar): href dropped
- https://whois.sudu.cn/ (1 registrar): hreflang wrapped
- https://www.pairdomains.com/rdap/ (1 registrar): digest dropped

