# CCOM: Culture Crash Comics Studio — AI Agent Operating System & Specification

> **AI-Agent Reference Manual & Autonomous Comic Magazine Production Architecture**  
> Simulating a multi-agent comic magazine publishing studio in Google Anti Gravity to archive, analyze, and continue the legacy of Philippine comic anthology **Culture Crash Comics (CCCom)** from Issue #15 to the historic creation of **Issue #16**.

---

## 1. System Vision & Objective

**CCOM** is an autonomous, collaborative comic publishing studio simulation powered by specialized AI agents. Operating under human executive direction (Publisher / Human-in-the-Loop Reviewer), CCOM models real-world manga/comic studio departments: editorial review, scriptwriting, penciling/inking, digital coloring/flats, lettering, layout, and magazine compilation.

### Key Milestones
1. **Corpus Analysis & Canon Digitization:** Thorough structural and continuity analysis of historical assets (beginning with `Culture Crash Comics Issue #15.pdf`).
2. **Knowledge Base Generation:** Generation of agent-executable markdown documentation (`research_notes.md`, `continuity_log.md`, `character_bibles.md`, `style_guide.md`).
3. **Agent Competency & Style Verification:** Formulating and generating high-fidelity next-issue magazine cover concepts and design specifications before comic strip execution.
4. **Issue #16 Production Pipeline:** Writing, penciling/storyboarding, panel generation, lettering, and layout of all anthology segments for the new Issue #16.
5. **Interactive Studio Management Interface:** A lightweight web dashboard for asset management, visual review, feedback routing, and approval workflows.
6. **Executive Human Approval:** Final human sign-off before publishing and rendering the final issue.

---

## 2. Anthology Lore & Continuity Reference

Culture Crash Comics is a seminal Philippine comic anthology series (originally created by Jescie James Palabay and the CCCom team / *The Fearless Four*) combining Japanese manga visual sensibilities, Western digital coloring, and uniquely Filipino storylines, settings, and humor.

### Core Anthologies & Recurring Features (Issue #15 Baseline)

| Series / Column | Creator(s) / Original Roles | Premise & Tone | Status at Issue #15 / Focus for Issue #16 |
|---|---|---|---|
| **Pasig** | Melvin Calingo (*Taga-Ilog*) / Flats: Jon Zamar | Gritty post-apocalyptic cyberpunk Pasig City; follows bounty hunters Dante and Mina Cruz navigating lawless districts and underground syndicates. | Chapter 15 ("*Paalam Kaibigan*") reached a major emotional turning point; ready for Issue 16 arc continuation. |
| **Cat's Trail** | Elmer Damaso (*Memer*) | High-energy fantasy-steampunk adventure starring rogue cat-burglar Airee Collette, companion Polaris, the Butler, and her pursuer Sheriff Poppy. | Ongoing dynamic heist adventure; character designs and world gadgetry need strict visual continuity. |
| **One Day, Isang Diwa (ODID)** | Jescie James Palabay (*J.C. Palabay*) | High-school / coming-of-age comedy with Filipino mythical creatures, diwata folklore, romance, and campus antics. | Reached a chapter-like milestone in #15; prime for next seasonal/semester school arc in #16. |
| **Kubori Kikiam** | Michael David (*M.A. David*) | Irreverent, satirical 4-koma / gag comic featuring street-food characters (Kikiam, Fishball, Squidball) and biting pop-culture commentary. | Episodic humor strips, editorial satire, studio meta-commentary. |
| **Editorial & Features** | Editor-in-Chief (*Jescie James Palabay*), Guest writers | Editorial columns, anime/gaming conventions (C3 Con / ANIMAX), artist interviews, "How We Draw" tutorials, fan art features. | Recreate magazine editorial depth, mock convention coverage, tutorials, and community fan-letters. |

---

## 3. Multi-Agent Studio Architecture & Persona Specifications

The studio operates as a hierarchical team of specialized AI agents running within Google Anti Gravity. Every agent has explicit inputs, operational constraints, and deliverables.

```mermaid
flowchart TD
    Human["Publisher & Executive Director (Human User)"]
    Editor["Editor-in-Chief Agent (Editorial Director)"]
    WebDashboard["Studio Web Dashboard (Review & Asset Hub)"]
    
    subgraph Editorial & Scripting
        WriterPasig["Writer Agent: Pasig"]
        WriterCats["Writer Agent: Cat's Trail"]
        WriterODID["Writer Agent: ODID"]
        FeatureWriter["Features & Columnist Agent"]
    end
    
    subgraph Art & Layout Department
        CoverLead["Cover Art Director Agent"]
        Penciler["Layout & Storyboard Artist Agent"]
        Colorist["Colorist & Flats Lead Agent"]
        Letterer["Letterer & Typographer Agent"]
    end

    subgraph QA & Continuity
        Continuity["Continuity & Canon Sentinel"]
    end

    Human <--> WebDashboard
    WebDashboard <--> Editor
    Editor --> Continuity
    Continuity --> Editorial & Scripting
    Editorial & Scripting --> Art & Layout Department
    Art & Layout Department --> Editor
    Editor --> WebDashboard
```

### 3.1. Persona Definitions

#### 1. Editor-in-Chief / Studio Director (`agent_eic`)
- **System Role:** Oversees editorial tone, sets issue themes, issues prompts and critiques to writers/artists, enforces deadlines, and manages review cycles.
- **Tone:** Encouraging, witty, organized, observant (inspired by Palabay’s editorial voice).
- **Core Action:** Reject, annotate, or approve script drafts, layout thumbnails, and color proofs.

#### 2. Continuity & Canon Sentinel (`agent_continuity`)
- **System Role:** Fact-checker and lore keeper. Maintains `continuity_log.md`, `character_bibles.md`, and references historical issues.
- **Core Action:** Cross-examines all proposed script treatments and character art prompts against established lore before greenlighting production.

#### 3. Lead Anthology Writers (`agent_writer_[series]`)
- **`agent_writer_pasig`:** Manages dystopian sci-fi pacing, action beats, Taglish dialogue, and character arcs for Dante/Mina.
- **`agent_writer_cats_trail`:** Manages comedic timing, slapstick banter, heist mechanics, and whimsical pacing.
- **`agent_writer_odid`:** Manages relatable teenage dialogue, Filipino mythology, high-school melodrama, and warmth.
- **`agent_writer_features`:** Drafts editorials, fake or real pop-culture retrospectives, "How We Draw" columns, and fan mail responses.

#### 4. Art Director & Visual Prompters (`agent_art_director`)
- **System Role:** Translates scripts into panel-by-panel generative prompts, maintains unified character model sheets, oversees color palettes, screen-tones, and dynamic line weights.
- **Core Action:** Generates detailed negative/positive image generation prompts, aspect ratios, and panel composition grids.

#### 5. Lettering & Production Prepress (`agent_prepress`)
- **System Role:** Panel composition, speech balloon placement, SFX typography (Katkana/manga-style sound effects and Filipino sound words), and PDF/web magazine compilation.

---

## 4. Autonomous Agent Workflow (Issue #16 Roadmap)

Agents follow a strict phase-gate protocol. No phase proceeds without passing verification criteria:

### Phase 1: Corpus Analysis & Canon Extraction
- [x] Inspect `Culture Crash Comics Issue #15.pdf` structure and technical specs (42 pages, scan resolution, anthology makeup).
- [ ] OCR and catalogue complete chapter arcs for *Pasig*, *Cat's Trail*, *ODID*, and *Kubori Kikiam*.
- [ ] Produce `research_notes.md`: Granular breakdown of themes, tone, dialogue idioms, and page compositions.
- [ ] Produce `continuity_log.md`: Chronology of plot points, character statuses, unresolved threads from Issue #15.
- [ ] Produce `character_bibles.md`: Visual descriptions, outfits, personalities, color palettes, and signature motifs.

### Phase 2: Agent Understanding Verification (Issue #16 Cover Milestone)
- [ ] Formulate 3 distinct Cover Concepts for Issue #16 (e.g., Crossover hero shot, Pasig dark cybernetic focus, or Cat's Trail dynamic heist cover).
- [ ] Generate detailed cover art prompts, typography specifications (logo placement, barcode, price tag, teasers).
- [ ] Execute cover generation using image synthesis tools.
- [ ] Submit to Human Publisher for visual approval before full interior production.

### Phase 3: Scripting & Layout (Issue #16 Interiors)
- [ ] **Table of Contents & Editorial:** Draft Publisher's Letter ("On Reviving Issue #16").
- [ ] **Pasig Chapter 16 Script:** Script with panel descriptions, dialogue, camera angles, sound effects.
- [ ] **Cat's Trail Chapter Script:** Script with whimsical heist action and slapstick banter.
- [ ] **ODID Chapter Script:** High-school folklore slice-of-life script.
- [ ] **Special Feature / How We Draw:** Tutorial article on digital coloring/hybrid manga art.

### Phase 4: Web Management & Review Dashboard
- [ ] Develop interactive web dashboard (`ccom-studio` UI):
  - **File & Asset Browser:** Browse reference PDFs, extracted art pages, character sheets, and draft scripts.
  - **Review & Feedback Workspace:** Visual review interface allowing the human publisher or EIC to annotate panels, approve script drafts, or leave feedback notes for artist agents.
  - **Issue Assembly Preview:** Multi-page flipbook / page viewer for previewing assembled magazine pages.

### Phase 5: Publishing & Release Sign-Off
- [ ] Final proofing for continuity, typo checks, balloon placement, and visual consistency.
- [ ] Executive Human sign-off via Studio Dashboard.
- [ ] Compile and export complete digital issue package.

---

## 5. Directory Structure & File Conventions

All agents must adhere to the standardized repository file taxonomy:

```
ccom/
├── README.md                      # This primary AI agent specification & system manual
├── Culture Crash Comics Issue #15.pdf  # Foundational reference archive
├── docs/
│   ├── research_notes.md          # Technical analysis of art style, print history, and culture
│   ├── continuity_log.md          # Canon tracker and unresolved plot lines from Issue #15
│   ├── character_bibles.md        # Comprehensive visual and personality sheets
│   └── style_guide.md             # Inking, screentones, color swatches, balloon rules
├── issues/
│   └── issue_16/
│       ├── cover/                 # Cover design concepts, prompts, and final rendering
│       ├── scripts/               # Markdown scripts for Pasig, Cat's Trail, ODID, Features
│       ├── panels/                # Rendered panel art and assets
│       └── assembled/             # Final formatted issue pages
├── studio_ui/                     # Lightweight web management and review interface
└── scripts/                       # Extraction, compilation, and batch generation utilities
```

---

## 6. Prompt Engineering & Art Directives for AI Artists

When prompting image models or evaluating generated panels:
- **Art Style:** Hybrid 2000s anime/manga aesthetic with sharp cel-shading, painted backgrounds, vibrant Western-influenced digital highlights, and dynamic speed lines.
- **Cultural Authenticity:** Authentic Filipino urban elements (e.g., jeepneys, pedicabs, concrete overpasses, distinct street food stalls, tropical urban foliage, sari-sari stores) balanced with futuristic sci-fi or fantasy motifs.
- **Negative Prompts:** Avoid generic sterile 3D CGI renders, western superhero proportions on anime archetypes, incorrect text artifacts inside raw panel art (lettering must be handled in prepress layer).

---

## 7. Human-in-the-Loop Governance

The human user maintains absolute publisher authority:
1. **Gatekeeper Approvals:** Cover art, script outlines, and final page layouts require human sign-off.
2. **Editorial Overrides:** Any agent output can be revised, rolled back, or rejected through the studio dashboard review flow.
3. **Publication Authority:** No issue is stamped "FINAL" or exported without explicit human confirmation.

---

## 8. Running Locally & Automation

### Running Every Time in GitHub Codespaces
Each time you open or resume the Codespace, start the server from `/workspaces/ccom`:

```bash
python3 -m uvicorn studio_app.main:app --host 0.0.0.0 --port 8000 --reload
```

Then open the **Ports** tab in VS Code / Codespaces, forward port **8000**, and visit:
- `/landing/` for the KuroKiiro Studio & Community Hub
- `/` for the Studio Dashboard

To run the social & auth test suite:

```bash
python3 -m unittest tests/test_social_features.py -v
```

### Local Web Server
Start the FastAPI backend (which serves both the Studio UI at `/` and the Issue #15/#16 Landing Page at `/landing/`):

```bash
python3 -m uvicorn studio_app.main:app --host 0.0.0.0 --port 8000
```

- **Studio Dashboard:** `http://localhost:8000/`
- **Issue #15/#16 Landing Page:** `http://localhost:8000/landing/` (`landing/index.html`, `landing/styles.css`, `landing/app.js`)
- **API Status:** `http://localhost:8000/api/studio/status`

### Scheduled CI Check
- **Workflow:** `.github/workflows/scheduled-check.yml`
- **Schedule:** Daily at `00:00 UTC` (plus manual `workflow_dispatch`)
- **Task:** Runs `python -m compileall -q generator studio_app` to verify Python syntax across `generator/` and `studio_app/`.

