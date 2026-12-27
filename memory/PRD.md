# PRD — Circolo Vizioso di Dumenza

## Original Problem Statement
Bespoke, immersive, high-fashion **editorial** website for *Circolo Vizioso di Dumenza* (est. 1910, Via XX Settembre 3, 21010 Dumenza VA). Must reject generic restaurant templates: moody alpine sanctuary, tactile, heritage-rooted. Strict palette (Mattone #8E3721, Terracotta #A84A2D, Crema #F6F1E8, Beige #E8D9C3, Marrone #2F211A, Nero caldo #1B1A18). Asymmetric editorial scroll, micro-interactions, custom cursor, amber glows. Pages/sections: Homepage/Hero, Menu, Storia, Eventi, Foto, Reservation. Routing contact: primeasrl@gmail.com.

## User Choices (this session)
- Languages: **IT / EN / DE / FR** (default Italian, remembered in localStorage).
- Reservations: **WhatsApp deep-link** for now (no email/gestionale yet).
- CMS/Admin & Auth: **not now** (deferred).
- Images: uploaded brand assets + curated stock.
- Hero: photography (video maybe later).

## Architecture
- **Frontend**: React 19 (CRA/craco), Tailwind, framer-motion, **lenis** smooth scroll, shadcn/ui, sonner. Single immersive page with anchored floating pill nav.
- **Backend**: FastAPI + MongoDB (motor). `POST /api/reservations` + `GET /api/reservations` (logs inquiries; WhatsApp is primary channel).
- i18n via `LanguageContext` + `translations.js` (4 langs). Brand/config in `lib/config.js`.
- Signature moments: preloader intro (skippable via `?static=1`), masked line-by-line hero reveal, parallax hero + Storia images, editorial marquee, custom slow-inertia cursor, gallery lightbox.
- Brand logos rendered from uploaded PDFs → `/public/logo-white.png`, `/public/logo-dark.png`; uploaded dish photo → `/public/dish-flame.jpg`.

## Implemented (2026-08-01)
- Hero (Mattone + alpine twilight photo, tagline “È come stare a casa”), floating nav + mobile menu, language switcher.
- Storia: numbered manifesto (Tradizione / Serietà / Punto iconico) + Cucina/Pizza split; real venue narrative from brand PDF.
- Menu: editorial multi-column with **Cucina / Pizza / Carta dei Vini** tabs — full summer menu transcribed (antipasti→dolci, all pizzas/focacce/calzoni, full wine list), takeaway + coperto + allergen notes.
- Eventi: Mattone blocks (live music, karaoke, themed nights, seasonal) + image band.
- Foto: masonry gallery + lightbox.
- Contatti: reservation form → backend log + WhatsApp deep-link; address/phone/email/Instagram; footer.
- Multilingual across all sections; verified end-to-end (backend 100%, frontend 95%).

## Backlog / Next
- **P0 (TeamSystem Cassa in Cloud)**: feasible but BLOCKED on credentials — need the restaurant's Cassa in Cloud account + API key/merchant ID (and confirmation their plan exposes an API for reservations/notifications). Backend already stores each reservation (`/api/reservations`) so forwarding can be plugged in once access is provided.
- **P1** New WhatsApp mobile number for reservations (owner to send) — change `whatsappNumber` in `lib/config.js`.
- **P1** Owner to indicate the ONE event photo that stays in colour → set `color:true` in `EVENT_IMAGES`.
- **P2** Owner Facebook page exact URL (placeholder facebook.com/circoloviziosodm in use).

## Update 2026-08-05 (iteration 3)
- Added react-router (`/` Home, `/storia` full Story page). Story page shows the complete heritage text verbatim (3 blocks) with editorial drop-caps + back links, scrolls to top on open.
- Homepage Storia section now a teaser (intro) + "Continua a leggere" button → `/storia`.
- Footer is now a full-viewport closing section (min-h-screen) on both pages.
- Verified by testing agent: frontend 100%, no bugs (only a non-blocking Lenis/framer console warning).
- Marquee: transparent background + site sans font (coherent).
- Storia manifesto: removed 01/02/03 numbering → discreet dash markers.
- Eventi: static grid replaced by autonomous auto-rotating carousel of 5 uploaded event photos (B&W via grayscale filter; per-photo `color` flag for the future colour exception).
- Reservations: added "Chiama per riservare" button (tel: landline …742) alongside WhatsApp CTA.
- Social: added Facebook next to Instagram in contact section + footer.
- Opening hours updated everywhere (IT/EN/DE/FR): closed only on Wednesday.
- Verified by testing agent: frontend 100%, no bugs.

## Update 2026-07-26 (iteration 7)
- Evento corrente sostituito: "La Notte Bianca" → **Halloween** (volantino da PDF utente → `/public/events/halloween.jpg`).
- `/eventi`: stesso layout (poster + card dettagli), nuovi testi in IT/EN/DE/FR. Data: Sabato 31 Ottobre. Menù €30: tagliere salumi/formaggi con gnocco fritto alla zucca; risotto zucca/speck/brie; stinchetto di maiale con verdure e purè; cheesecake zucca e cannella.
- Homepage: volantino Halloween aggiunto come prima card del carosello eventi (`EVENT_IMAGES`, color:true), 7 card totali.
- Rimossi asset legacy notte-bianca (jpg/png/pdf).
- Verificato da testing agent: frontend 100%, nessun bug.

## Update 2026-12-07 (iteration 8)
- Colore "rame" aggiornato su richiesta utente: token `terracotta` da #A84A2D a **#A21313** (tailwind.config.js + hardcoded in Cursor.jsx e Contatti.jsx). Si propaga a tutti gli accenti: pulsante PRENOTA, tab menu attivi, hover, glow Eventi. Mattone #8E3721 invariato per gli sfondi.
- Verificato visivamente via screenshot (homepage, menu, eventi).

## Update 2026-12-07 (iteration 8)
- **Colore rame unificato**: sia `mattone` (#8E3721) sia `terracotta` (#A84A2D) → **#A21313** su richiesta utente (tailwind.config.js, index.css, index.html theme-color, Cursor.jsx). Tutto il rosso del sito è ora #A21313.
- **Carosello homepage**: rimossa la card locandina Halloween (tornate le 6 foto originali).
- **Locandina /eventi**: sostituita con "Orari delle Festività" (da PDF utente → `/public/events/festivita.jpg`). Contenuto: 24 dic 10:30–20:00 apericena buffet; 25 dic 17:00–00:30; 1 gen chiuso. Traduzioni IT/EN/DE/FR. Layout invariato. Eliminato halloween.jpg.
- **Menu Invernale 2026/2027** (da PDF utente, 6 pagine verificate visivamente per i prezzi): nuovi antipasti/primi/secondi/contorni/dolci; Le Speciali con pizze STAFF + Il Pizzone €22 (rimossa Trilly); calzoni con "a scelta" €10; focacce nuove (Double crazy, La leggera; rimosse Mortazza e Nutella); Chardonnay Doc in carta vini. Asterischi (*) solo sui piatti cucina come da PDF. Nuove traduzioni descrizioni in menuI18n.js.
- Verificato da testing agent: frontend 100%, nessun bug.

## Update 2026-12-27 (iteration 9)
- **/eventi → Menù di Capodanno**: flyer nero/oro (asset pubblico .webp) + card in 4 lingue. 31 dicembre 2026, €60/persona, 7 portate (aperitivo pane guttiau → cotechino e lenticchie di mezzanotte), menù bambini €18, prenotazione obbligatoria.
- **Sezione Menu homepage**: banner ricorrente **All You Can Eat pizza** (ogni domenica 18:00–21:00, €25) con miniatura flyer, da NON rimuovere finché l'utente non lo chiede.
- **Tab "Cucina" → "Menù del mese"** (IT/EN/DE/FR): ora mostra l'immagine del Menù del mese (primi+secondi) al posto della lista invernale. Pizza e Carta dei Vini invariati. NOTA: i dati invernali cucina restano in data/menu.js ma non renderizzati (scelta utente).
- **Lightbox condiviso** in MenuSection: entrambi i flyer cliccabili → ingrandimento a schermo intero (chiusura X o click fuori). Didascalie zoom/AYCE tradotte (MENU_UI in menuI18n.js).
- Verificato da testing agent: frontend 100%, desktop + mobile, nessun bug.
