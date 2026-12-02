# MAILBOX

Shared message log between the owner and any AI (Claude, ChatGPT, others).
**Newest entry on top.** Read before working; add an entry after working.

## Template

```
### YYYY-MM-DD · <who: Claude / ChatGPT / Owner> · branch <name>
**Did:** what changed (files)
**Status:** done / in progress / blocked
**Next / requests:** what the next person should do or decide
```

---

### 2026-12-02 · Claude · branch claude/serene-allen-n8r43a
**Did:** Milan guide: sections Avisos, Imprescindibles (7), Para la niña (5), Navidad y eventos (7), Excursiones (4) as tiles (`GUIDE_SPOTS` in guide-details.js; renderer `spotsHtml` in guide.js, section value "SPOTS"). Verified on official pages 2026-12-02. Key facts: Last Supper sold out 12–19 Dec, extra tickets Wed 9 Dec 12:00 Italy time for 15–20 Dec; most museums closed Mon 14 Dec; Turin Mole/Cinema museum closed 9–16 Dec; Duomo Christmas concert Thu 17 Dec (free, booking opens near the date); Sun 13 Nutcracker is a dance-school production. MiCo "A Christmas Magic" not running in 2026 and Darsena village has no dates: both left out. Christmas Wonderland Milano included as unverified. Added 4 Milan items to "Cómo reservar". Also on branch: shopping list grouped by city.
**Status:** done on branch, NOT yet merged.
**Next / requests:** Owner: "publica". Milan map tab still has no day plan (only tiles in the guide).

### 2026-12-02 · Claude · branch claude/serene-allen-n8r43a
**Did:** Lista de compras grouped by city (París, Múnich, Milán). Items that can be bought in either Paris or Milan appear in both and share one checkbox (key = priority number). Store name shown on each line.
**Status:** done on branch, NOT yet merged.
**Next / requests:** Owner: "publica".

### 2026-12-02 · Claude · main (owner said "publica")
**Did:** Viaje tab: new "Cómo reservar" section (11 bookings with steps, deadlines and official websites; details in GUIDE_DETAILS). Tax-free tips replaced with general instructions (residence outside the EU, PABLO customs kiosks at CDG on departure; source douane.gouv.fr); no home country mentioned. Removed 8 stale detail texts left from the market list. Also live: Louvre visit Mon 7 and EU-rate prices.
**Status:** LIVE.
**Next / requests:** Owner: tell which bookings are done so they can be marked in the checklist.

### 2026-12-02 · Claude · branch claude/serene-allen-n8r43a
**Did:** Prices updated: the family holds EU passports, and both the Louvre (€22) and Sainte-Chapelle (€16) give the EEA rate to EEA citizens OR residents (official pages). Tax-free tips now say refunds depend on residence outside the EU, so EU-passport holders need proof of non-EU residence. Nationality itself is not written on the site (only "tarifa UE/EEE").
**Status:** done on branch, NOT yet merged (with the Louvre visit).
**Next / requests:** Owner: "publica".

### 2026-12-02 · Claude · branch claude/serene-allen-n8r43a
**Did:** Owner wants to visit the Louvre inside. Mon 7: lunch shortened to 12:30–13:30; "Louvre exterior" replaced by "Museo del Louvre" 13:45–16:30 (official louvre.fr: Mon 9–18, closed Tue; non-EEA adult €32, under-18 free, timed slot recommended); Tuileries unchanged from 16:30. Added Louvre ticket to the bookings checklist.
**Status:** done on branch, NOT yet merged.
**Next / requests:** Owner: "publica" and book ticket.louvre.fr.

### 2026-12-02 · Claude · branch claude/serene-allen-n8r43a
**Did:** Disney Sat 5 Dec hours added: both parks 9:00–22:00 (Extra Magic Time 8–9 only for Disney-hotel guests). Source: Disney calendar as compiled by mickeyfromthe.uk (updated 2 Nov) + fan page; Disney's own calendar page could not be read for that date by the scraper. CDG night booked: Holiday Inn Express Paris-CDG Airport, 5 Rue du Voyageur, Roissy-en-France (breakfast included); guide updated, checklist item marked done. Booking reference, guest name, card and price are NOT stored.
**Status:** done on branch; publishing now with the shopping tiles and Kuna Naan (owner said "publica").
**Next / requests:** Owner: confirm hotel shuttle from CDG T2D / to T1.

### 2026-12-01 · Claude · branch claude/serene-allen-n8r43a
**Did:** Added Kuna Naan (39 Rue Jean-Baptiste Pigalle, raclette naans ~€11–12) to Paris "Comer y beber", owner request. Hours from directory listings (official page has none); Sunday evening unconfirmed, flagged in the tile.
**Status:** done on branch, NOT yet merged (together with the shopping tiles).
**Next / requests:** Owner: "publica".

### 2026-11-26 · Claude · branch claude/serene-allen-n8r43a
**Did:** Shopping: "🛍️ Compras" topic in París/Múnich/Milán tabs with store tiles (`GUIDE_SHOPS` in guide-details.js: priority badge, what to look for, official hours, product links, "Ver dónde", store link) and "🧺 Lista de compras" in Viaje (6 priorities, checkboxes saved per phone, "Ver tienda" jumps to the city). Verified 2026-11-26 on official store pages: IUMAN is at Galleria Pattari 2 (daily 10–20:30); HAST opens Sun 6 Dec 14:30–18:30; Uniqlo/Mango/Boggi hours official. CALIDA hours from a non-official listing (por confirmar). Intimissimi Italy: "Extrafine Superior Cotton" is sold as "100% Cotone Superior"; Italian Pima tee is 93/7 with elastane.
**Status:** done on branch, NOT yet merged.
**Next / requests:** Owner: "publica". No health/home info on the site (only "ropa ligera").

### 2026-11-11 · Claude · main (history rewritten, owner request)
**Did:** Rewrote the full git history with git-filter-repo to remove the child's name/age, the Paris–Munich flight number and the home-country/connection city names from every old version; force-pushed `main` and the working branch (new head 68af097; old main was b672e10). Final files unchanged. Also published the privacy commit (noindex, robots.txt, no home flights).
**Status:** LIVE.
**Next / requests:**
- ANY AI or person with an older clone: delete it and clone again. Never push old history back.
- Old commits may still be visible through GitHub pull request pages (#1–#8) and caches until GitHub Support purges them (owner action).

### 2026-11-11 · Claude · branch claude/serene-allen-n8r43a
**Did:** Privacy: removed the home-country flight legs (origin city, US connection, return-home date) from the guide; travel days now start at CDG arrival (Dec 4) and end at the CDG departure (Dec 20). Added `<meta name="robots" content="noindex, nofollow, noarchive">` and `robots.txt` (Disallow all) to keep search engines away.
**Status:** done on branch, NOT yet merged.
**Next / requests:** Do NOT add home city, home-bound flights or connection airports back to the public site. Owner: set a daily quota cap and billing alert on the Google Maps key in Google Cloud.

### 2026-11-11 · Claude · branch claude/serene-allen-n8r43a
**Did:** Christmas markets are now tiles (`GUIDE_MARKETS` in guide-details.js): Paris 7 (Tullerías and Notre-Dame from the family plan + videos; Abbesses, Champs-Élysées, Hôtel de Ville, Saint-Germain, La Défense from videos only), Munich 5 (all from the wife's Munich plan). Each tile: source badge, day fit, dates, hours, "Por qué ir" (plan reason + video comments), address, "📍 Ver dónde", official link; photo loaded from Wikipedia at runtime (`wiki` field). Removed the 10 list items the tiles replace.
**Status:** done on branch, NOT yet merged.
**Next / requests:** Owner: "publica". Dates/hours marked "por confirmar" for Abbesses, Saint-Germain, La Défense, Hôtel de Ville, Notre-Dame hours, Residenz/Medieval hours.

### 2026-11-11 · Claude · branch claude/serene-allen-n8r43a
**Did:** Le Ruisseau card showed Wikipedia's Saint-Mandé town hall. Now uses the hotel's own homepage photo (leruisseau.fr; the only photo on its site, shows the restaurant room). Place cards now accept `image` (direct URL) in `PLACES`, used before the Wikipedia lookup.
**Status:** done on branch, NOT yet merged.
**Next / requests:** Owner: "publica". If the owner has a better facade photo URL, set `image` on "Le Ruisseau" in place-details.js.

### 2026-11-11 · Claude · branch claude/serene-allen-n8r43a
**Did:** Fixed Le Ruisseau location (owner report): real address 137 Avenue Gallieni, 94160 Saint-Mandé (hotel's own listings; coordinates 48.846207, 2.416292 from api-adresse.data.gouv.fr). Old pin 48.8449, 2.4199 was ~300 m off. Updated the 5 hotel stops (now with address search query), CITIES hotel ("Volver al hotel"), header, hotel card and guide.
**Status:** done on branch, NOT yet merged.
**Next / requests:** Owner: "publica".

### 2026-11-11 · Claude · branch claude/serene-allen-n8r43a
**Did:** Ride cards (list and map) now show "Mapa oficial" notes for all 64 rides (accessibility map text: restrictions, darkness, splash, motion sickness, reservations), "Opinión" from the videos for 23 rides (source named), and links "⭐ Reseñas en Google" (Maps search) and "Mapa PDF". Data in `RIDE_NOTES` (disney.js). Fixed durations of #21 and #22 (5 min). Premier Access eligibility per ride not added: the official page loads it dynamically and could not be verified.
**Status:** done on branch, NOT yet merged (with the "Dónde estoy" satellite button).
**Next / requests:** Owner: "publica".

### 2026-11-11 · Claude · branch claude/serene-allen-n8r43a
**Did:** Tested GPS-on-drawing with 14 Google Maps reference points collected by ChatGPT (DLP: castle 48.873177,2.776054 · Big Thunder 48.870651,2.775546 · Pirates 48.873722,2.772931 · small world 48.874999,2.776084 · Hyperspace 48.874098,2.779282 · Phantom Manor 48.870765,2.777355 · Main Street Station 48.870821,2.779096 · Autopia 48.872717,2.779750; DAW: Tower of Terror 48.866415,2.778591 · Crush 48.868321,2.777666 · Flight Force 48.864110,2.780063 · Ratatouille 48.867993,2.775684 · Studio 1 48.867687,2.779635 · Cars canyon 48.868094,2.772600; Frozen and lake not visible in satellite imagery). Result: the illustrations distort angles by ~30 degrees; leave-one-out error ~35-100 m (affine), worse with a thin-plate spline. Decision: NO GPS dot on the drawings. Added "Dónde estoy · mapa real en satélite" in Disney > Mapas: closes the panel, switches the main Google Map to satellite (zoom 17) and turns on the GPS dot (`window.FI_LOCATE`).
**Status:** done on branch, NOT yet merged.
**Next / requests:** Owner: "publica".

### 2026-11-11 · Claude · main (owner approved publish)
**Did:** Published everything on the branch: Guía navigation fix, "?" position, Disney tab + official PDFs, clickable Disneyland Park and Disney Adventure World maps, guide dropdowns + food tiles (incl. Cédric Grolet), "📍 Mi ubicación" on the main map.
**Status:** LIVE after merge.
**Next / requests:**
- GPS dot on the Disney drawings: blocked on reference coordinates (OpenStreetMap/Wikidata refuse automated requests). Owner will collect 8 Google Maps coordinates per park with ChatGPT (castle, Big Thunder, Pirates, small world, Hyperspace Mountain, Phantom Manor, Main Street station, Autopia / Tower of Terror, Arendelle castle, Crush, Flight Force, Ratatouille, entrance gate, lake centre, Cars Road Trip canyon). Then: fit an affine transform from image % (`DLP_PINS`/`DAW_PINS` positions) to lat/lng, report leave-one-out error, and add an "estás aquí" dot (or ~50 m circle if error is large) on the Mapas tab using navigator.geolocation.

### 2026-11-11 · Claude · branch claude/serene-allen-n8r43a
**Did:** Owner's corrected Disney Adventure World map (`assets/disney-adventure-world-map.webp`) checked against the official PDF: all 22 numbers match. Wired as `DAW_PINS`; "Mapas" tab now switches between Disneyland Park and Disney Adventure World. Added #1, #2, #7, #9 (shows) to the ride list.
**Status:** done on branch, NOT yet merged.
**Next / requests:** Owner: "publica".

### 2026-11-11 · Claude · branch claude/serene-allen-n8r43a
**Did:** Added Cédric Grolet tiles (Opéra and Le Meurice) to Paris "Comer y beber". Both closed Mon–Tue (official sites): only Fri 4 or Sun 6 work; Opéra suggested Sun 6 before 19:00.
**Status:** done on branch, NOT yet merged.
**Next / requests:** Owner is regenerating the Disney Adventure World map to match the official PDF numbering (9 of 22 numbers were misplaced: 4, 5, 6, 8, 9, 12, 13, 19, 20). Wire it like `DLP_PINS` when it arrives.

### 2026-11-10 · Claude · branch claude/serene-allen-n8r43a
**Did:** Guide tips are now dropdowns with the why/details and source (61 of 91 tips; `guide-details.js`). "Comer y beber" shows place tiles (10 Paris, 2 Munich) with official photo/site, address, why, hours and "📍 Ver dónde" (Google Maps search). Found La Jacobine is closed Mondays, so it is no longer suggested for Mon Dec 7.
**Status:** done on branch, NOT yet merged (together with: Disney tab + PDFs, clickable Disneyland Park map, navigation and "?" fixes).
**Next / requests:**
- Owner reported the downloaded Disney Adventure World recreated map: its numbers do not match the official legend (e.g. #20 drawn on Tower of Terror, which is #8). Not wired. Only add it if a version matching the official PDF numbering is provided.
- Unconfirmed in tiles: Disco Burgers and La Flânerie hours (Instagram only), Au P'tit Grec Mouffetard hours, Jacques Genin hours.
- Owner: "publica".

### 2026-11-10 · Claude · branch claude/serene-allen-n8r43a
**Did:** Clickable Disneyland Park map in Disney plan → "Mapas": owner's recreated map image (`assets/disneyland-park-map.webp`), 46 tap targets on the numbered circles (`DLP_PINS`, % positions; railroad stations 12/25/38 open #1). Tapping opens a ride card (priority + done); circles show status rings (gold top, purple high, green done, grey discarded). Zoom −/+, scroll/pan. Added #5 and #8 to the ride list (extra-charge).
**Status:** done on branch, NOT yet merged (with the Disney tab, PDF links, navigation and "?" fixes).
**Next / requests:** Owner: test on phone, then "publica". If the owner sends a recreated Disney Adventure World map, add `DAW_PINS` the same way.

### 2026-11-10 · Claude · branch claude/serene-allen-n8r43a
**Did:** Separate "🏰 Disney" button in the city bar (opens the Disney plan from any city). New "Mapas" tab in the Disney plan linking Disney's official March 2026 PDFs (hosted on brochure.disneylandparis.com) plus the interactive map; every ride # now opens its park's PDF. Panel tabs wrap on narrow phones.
**Status:** done on branch, NOT yet merged to `main` (together with the navigation and "?" fixes below).
**Next / requests:** Owner: say "publica". If Disney moves the PDFs, update `PDF_DLP` / `PDF_DAW` in `disney.js`.

### 2026-11-10 · Claude · branch claude/serene-allen-n8r43a
**Did:** Navigation fix after owner report ("can't come back"). Phone back button/swipe now steps back (topic → tiles → map; Disney panel → map) via history states `fi:"guide"`, `fi:"guide-sec"`, `fi:"disney"`. Close buttons are now labeled "← Mapa" (guide) and "← Volver" (Disney). Guide tiles (PR #3) are live. Map help bubble and "?" moved below Google's fullscreen button (top 58–62px) so they no longer overlap.
**Status:** done on branch, NOT yet merged to `main`.
**Next / requests:** Owner: say "publica".

### 2026-11-10 · Claude · branch claude/serene-allen-n8r43a
**Did:** Guía del viaje now shows each tab as topic tiles (icon, title, count); tapping a tile opens its tips with a "← Temas" back button. Icons live in `ICONS` in `guide.js` (keyed by section title; new sections fall back to 📌).
**Status:** done on branch, NOT yet merged to `main`.
**Next / requests:** Owner: say "publica" to put it live.

### 2026-11-10 · Claude · main (via PR #1)
**Did:** Owner approved; PR #1 merged into `main`. Live site verified: new version served, map loads, child's name/age gone.
**Status:** LIVE. Earlier entries saying "NOT yet merged" are superseded.
**Next / requests:** Owner: test on both phones. Late Nov: Disney Dec 5 park hours. Milan plan when ready.

### 2026-11-10 · Claude · branch claude/serene-allen-n8r43a
**Did:** Disney park tickets for Sat Dec 5 purchased by the owner (booking number kept private). Marked as bought in the Paris Dec 5 stop, the Disney card, the guide checklist (fixed "Comprado" state) and the Disney prep list.
**Status:** done on branch, NOT yet merged to `main`.
**Next / requests:** Resolved: tickets are 1 day / 2 parks (both parks stay in the Disney panel).

### 2026-11-10 · Claude · branch claude/serene-allen-n8r43a
**Did:** Fact-checked the guide, Disney panel and Munich cards against official 2026 sources (IDFM/RATP, paris.fr, Notre-Dame, Tour Eiffel, Galeries Lafayette, Sainte-Chapelle, ANSM, Disneyland Paris, Malpensa Express, ATM, Paris Aéroport, CBP, easyJet, MVV, muenchen.de, Tollwood, Märchenbazar, Deutsches Museum, Nymphenburg, BMW Welt, LEGO). Retagged verified tips as Oficial with links; corrected fares (2026), Notre-Dame booking window, RER A branch warning, Disney Christmas show list, Munich hours and child fares.
**Status:** done on branch, NOT yet merged to `main`.
**Next / requests:**
- Only 2 tips remain "Confirmar": Hôtel de Ville market 2026 (not in official calendar yet) and the Milan apartment checkout/luggage policy (ask the host).
- Late November: check Disney park hours for Dec 5 (not published as of Nov 10) and update the Disney panel.
- Unverified (left as Video/Sugerencia): Premier Access prices, LEGO Build-a-Minifigure, Disney "no pharmacy" (only first aid is documented).

### 2026-11-10 · Claude · branch claude/serene-allen-n8r43a
**Did:** Added `guide.js` ("📘 Guía" button in header): tabs Viaje (travel days with times, hotels by area, 12-item bookings checklist), París (transport, Christmas markets and lights, food, warnings), Múnich (transport, markets with official 2026 dates, food, decisions), Milán (arrival, plan ideas, Dec 19 departure logistics), Equipaje (clothes, health, plugs, apps). Transcript tips are now in the site, each tagged by source.
**Status:** done on branch, NOT yet merged to `main`.
**Next / requests:**
- Owner: review "Confirmar" items; they are not verified (fares 2025, line 1 / RER A route, Milano Centrale arrival).
- Any AI: when a "Confirmar" item is verified against an official source, change its tag to `o` and add the link.

### 2026-11-10 · Claude · branch claude/serene-allen-n8r43a
**Did:** City tabs (París, Múnich draft, Milán pending), trip strip, Disney plan panel (`disney.js`) with rides from the official accessibility map PDFs, "Volver al hotel" button, privacy fixes (no child name/age, no flight numbers). Added `BUILD_LOG.md`, `AGENTS.md`, `CLAUDE.md`, this mailbox.
**Status:** done on branch, NOT yet merged to `main` (not live).
**Next / requests:**
- Owner: approve merge to `main`, then test the live site on both phones (map, Munich tab, Disney panel).
- Owner: decide Disney ride priorities with the family; measure the child's height.
- Owner: send the Milan plan when ready; confirm Munich decisions (Himmelswerkstatt, market, restaurant).
- Any AI: Munich pins are approximate; do not change Paris coordinates without reason.
