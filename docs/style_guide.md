# CCOM Style Guide & Visual Reference Bible

## 1. Executive Aesthetic Definition
Culture Crash Comics (CCCom) embodies the seminal 2000s Philippine anime/manga boom. It uniquely combines:
1. **Japanese Manga Drafting:** Expressive facial anatomy, sharp chin silhouettes, stylized emotive eyes with clean highlight dots, dynamic hair strands with distinct shadow clumps, and dynamic perspective framing.
2. **Western / Digital Color Rendering:** Instead of raw black-and-white screentones, CCCom pioneered vibrant digital painted flats and gradients (Adobe Photoshop early-2000s workflow). Warm undertones, airbrushed ambient highlights, and cel-shaded cast shadows.
3. **Philippine Cultural Grittiness & Warmth:**
   - *Pasig:* Cyberpunk dystopia layered over Metro Manila infrastructure (concrete flyovers, galvanized zinc roofs, tangled electrical wires, tropical smog, warm sunset amber hues, dust particles, distressed military fatigues).
   - *One Day, Isang Diwa (ODID):* High school uniform aesthetics (white barong/polo with slacks, pleated skirts), suburban Manila residential alleys, tropical flora (banana leaves, sampaguita), mythological spirits (diwata, kapre) with gentle glowing auras.
   - *Cat's Trail:* Fantasy-steampunk airships, ornate brass goggles, whimsical European-tropical architecture, dynamic speed lines.
   - *Kubori Kikiam:* Hyper-expressive comedic 4-koma line art, satirical street food characters.

---

## 2. Technical Art Specifications

### Cover Anatomy (Issue #15 Baseline)
- **Dimensions / Aspect Ratio:** 2:3 or 3:4 portrait (standard A4/comic magazine format, ~877x1194 px or high-res 1754x2388 px).
- **Masthead:** Bold capitalized sans-serif "CULTURE CRASH" header across the upper third, with circular "COM" emblem badge in top-left corner.
- **Top Bar:** Bulleted feature list: `• MUSIC REVIEWS • COSPLAY TIPS • EVENT REPORTS • ANIME FEATURES •`.
- **Corner Badges:**
  - Price: `Php100` in vertical box.
  - Issue Number: `ISSUE 15` (to be updated to `ISSUE 16`).
  - Age Rating: `CC COM RATING: PG13 (PARENTAL GUIDANCE 13)`.
  - Barcode: Bottom left ISSN barcode `9 770115 593803`.
- **Character Composition:** Dramatic character focal point (e.g., emotional close-up or action pose) with painted background lighting (fiery orange/amber gradient, city ruins, or neon skyline).
- **Sidebar Teaser Badges:**
  - Featured interview / guest badge (e.g., ANIMAX Carnival / Koji Sawai or equivalent for Issue #16).
  - Story teasers: `PASIG`, `CAT'S TRAIL`, `KUBORI KIKIAM`, `ONE DAY ISANG DIWA`.

### Interior Comic Panels
- **Panel Borders:** Thick solid black borders (3px - 5px) on a stark black or dark grey gutter background for dramatic action scenes, and white gutters for lighthearted scenes.
- **Inking:** Crisp dark inking with variable line weight; cross-hatching and tapered feathering on muscle definition and clothing folds.
- **Color Grading:** Amber, sepia, dusty olive, and muted crimson for action/combat in *Pasig*; bright pastel blues, warm yellows, and pinks for *ODID*.
- **Sound Effects (SFX):** Angular, hand-drawn brush lettering (`SHWP`, `SCHRKK`, `TP`, `BLAG`, `BOOM`) cutting through panel frames.
- **Speech Balloons:** Smooth rounded oval balloons with pointed tails directed toward character mouths; clean all-caps comic lettering.

---

## 3. Gemini Prompt Engineering Directives

When invoking Gemini (e.g. `imagen-3.0-generate-002` or `gemini-2.5-flash` / multimodal models):

### Positive Prompt Structure
```text
(Style: 2000s anime comic cover illustration, Culture Crash Comics aesthetic), 
(Subject: [Character action/emotion]),
(Setting: [Metro Manila post-apocalyptic cyberpunk city / school grounds]),
(Visual details: hand-drawn anime ink outlines, warm cel-shading with painted digital highlights, atmospheric lighting, dust and warm amber sun flare, retro Filipino comic magazine aesthetic, high detail, retro anime key visual),
(Composition: dynamic portrait composition, dramatic perspective)
```

### Mandatory Negative Constraints
```text
3d render, low poly, CGI, modern sterile digital vector, western hyper-realistic superhero style, photorealistic human photo, deformed hands, blurry outlines, muddy colors.
```
