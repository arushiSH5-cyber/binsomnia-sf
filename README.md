# Binsomnia SF

**Binnie the bin can't sleep until San Francisco's bins are sorted right.**

Binsomnia SF teaches the bin. Take one photo of an open bin and AI finds every item inside. You get a contamination score, a fix list, and a printable feedback tag in English, Spanish and Chinese to tape on the bin. The same app trains your team and logs food donations for California's SB 1383. It runs entirely on **Base44**.

**Challenge:** 2. Teach the bin, recycling feedback

| | |
|---|---|
| Live app (Base44 hosting) | https://binsomnia-sf-7899f924.base44.app |
| Slides | https://binsomnia-sf-7899f924.base44.app/slides.html |
| Demo video | [`demo/binsomnia-demo.mp4`](demo/binsomnia-demo.mp4) (narrated with ElevenLabs) |

![Binsomnia SF](docs/cover.png)

## Why it's different

Most waste-sorting apps stop at one photo of one item, then "which bin?" One person learns one answer, and nothing reaches the bin itself. Binsomnia **audits the whole bin** and closes the loop with the people who use it.

![Why Binsomnia is different](docs/different.png)

## AI Bin Audit, the headline feature

| 1. Photo of the open bin | 2. Score and fix list | 3. Feedback tag for the bin |
|---|---|---|
| <img src="docs/audit-1.png" width="240"> | <img src="docs/audit-2.png" width="240"> | <img src="docs/audit-tag.png" width="240"> |

1. In **Bin Doctor**, pick the bin (blue, green or black) and snap a photo.
2. The photo is uploaded with Base44 `UploadFile`, then the **`audit-bin` Base44 backend function** runs `InvokeLLM` with a strict JSON schema. The schema only allows ids from our list of 35 SF items, so the AI can't make up an item.
3. The app scores the bin (the share of items in the right bin), lists each wrong item and where it really goes, and prints a trilingual tag.
4. Logging the check saves a `BinCheck` record in Base44, so every phone in the building sees the same history and trend.

## Everything else

| Scan (guess first, Hear it) | Train (Sort Sprint) | Donate (SB 1383 log) | Tools (bin night) |
|---|---|---|---|
| <img src="docs/04-scan-right.png" width="180"> | <img src="docs/10-sprint.png" width="180"> | <img src="docs/11-donate.png" width="180"> | <img src="docs/12-tools.png" width="180"> |

- **Scan:** photo AI (`identify-item` function) or search 35 SF items. Quiz mode makes you guess first. **Hear it** reads the answer aloud.
- **Bin Doctor:** AI Bin Audit or tap items by hand. Clean score, fix list, feedback tag, score trend, CSV export.
- **Train:** 6-question quiz (pass mark 5/6), team roster, printable certificate, and **Sort Sprint**, a 30-second sorting game.
- **Donate:** 4-point food safety checklist, donation log for SB 1383 records, SF food rescue partners, a copyable pickup request, CSV export.
- **Tools:** Recology pickup day, weekly calendar reminder (.ics), bin-night checklist, trilingual bin sign, impact report.
- **Installable and offline:** a PWA with a Binnie app icon. Logs save on the device and sync to Base44 when you're back online.

## How we use Base44

Base44 is the whole backend: data, AI, file storage, hosting and deploys. There's no other server.

```mermaid
flowchart LR
  P[Phone: site/index.html PWA] -- "@base44/sdk createClient" --> B[(Base44 app)]
  P -- UploadFile --> F[Base44 file storage]
  P -- functions.invoke --> A[audit-bin function]
  P -- functions.invoke --> I[identify-item function]
  A -- "asServiceRole InvokeLLM + JSON schema" --> L[Base44 AI]
  I -- "asServiceRole InvokeLLM + JSON schema" --> L
  P -- "entities list / create / update" --> E[BinCheck, Donation, TrainingResult, Settings]
  H[Base44 hosting] -- serves --> P
```

| Base44 feature | Where | What it does |
|---|---|---|
| **Entities** | [`base44/entities/`](base44/entities) | `BinCheck`, `Donation`, `TrainingResult`, `Settings`. Shared logs across every device. Each entity lists its fields in a `.jsonc` file. |
| **Backend functions** | [`base44/functions/audit-bin`](base44/functions/audit-bin/entry.ts), [`identify-item`](base44/functions/identify-item/entry.ts) | Deno functions using `createClientFromRequest`. Base44 only allows `InvokeLLM` from the backend, so the AI runs here with `asServiceRole`. |
| **InvokeLLM with a JSON schema** | both functions | `response_json_schema` with an `enum` of our item ids, so the answer is always a real SF item. |
| **UploadFile** | `b44AI`, `b44Audit` in `site/index.html` | Photos are shrunk on the phone (640 to 896 px), uploaded, then the file URL goes to the function. |
| **JS SDK** | `b44Connect`, `b44Sync` in `site/index.html` | Auto-connects with the app id. It pushes records made offline, then pulls everyone's records. |
| **Hosting** | [`base44/config.jsonc`](base44/config.jsonc) | `site.outputDirectory: ./site` is served at the live URL, slides included. |
| **CLI deploys** | `npx base44 deploy --no-build` | One command pushes entities, functions and the site. |

## How it's built

- [`site/index.html`](site/index.html): the whole app, in plain HTML, CSS and JS with no build step. The pastel 3D look, Binnie the mascot, and doodle icons are all drawn in SVG.
- [`site/sw.js`](site/sw.js), [`site/manifest.webmanifest`](site/manifest.webmanifest): install and offline support. Base44 API calls are never cached.
- [`site/slides.html`](site/slides.html): the pitch deck, served by Base44 too.
- [`demo/`](demo): the demo video plus the scripts that made it (Playwright screenshots, ElevenLabs narration, ffmpeg).
- AI answers are cached per photo, so the same photo is instant the second time.

SF rules come from SF Environment and Recology guides. For example, batteries go in a sealed bag on top of the black bin, plastic bags never go in blue, and greasy pizza boxes, bones and shells go in green.

## Run it

```bash
npx base44 login
npx base44 deploy --yes --no-build
```

To try it locally, serve `site/` (for example `python3 -m http.server -d site`). Add `?local=1` to skip the Base44 connection.

## What's next

- Sign-in per building or team, with locked-down entity rules (data is public for the demo)
- Spanish and Chinese voice for Hear it
- Pickup-route reminders and a building leaderboard
