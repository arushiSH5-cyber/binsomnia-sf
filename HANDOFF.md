# Binsomnia SF: handoff

Last updated: Sat Dec 5, 2026, ~3:15 PM PT

## Links

| What | Where |
|---|---|
| Live app (Base44 hosting) | https://binsomnia-sf-7899f924.base44.app |
| Base44 dashboard | https://app.base44.com/apps/6b1493b8c928efa17899f924/editor/workspace/overview |
| GitHub repo (public) | https://github.com/arushiSH5-cyber/binsomnia-sf |
| Local folder | `~/Downloads/binsomnia-sf` |
| Your original file (untouched) | `~/Downloads/binsomnia-sf.html` |
| Base44 app ID | `6b1493b8c928efa17899f924` |

## Folder layout

```
binsomnia-sf/
  site/index.html                         the whole app (HTML + CSS + JS, no build step)
  site/manifest.webmanifest               install info (name, colors, icons)
  site/sw.js                              service worker: offline support
  site/icons/                             Binnie app icon (svg, 512, 192, 180)
  base44/config.jsonc                     Base44 project config (site served from ./site)
  base44/.app.jsonc                       app ID link, gitignored, do not commit
  base44/entities/*.jsonc                 BinCheck, Donation, TrainingResult, Settings
  base44/functions/identify-item/entry.ts AI photo -> item (calls InvokeLLM)
  README.md                               public README for judges
  BASE44-SETUP.md                         notes + the Base44 rebuild prompt
  HANDOFF.md                              this file
  original-backup.html                    copy of your original, gitignored
```

## What was done

**Kept exactly:** every feature, the pastel 3D look, Binnie, the fonts (Baloo 2 and Plus Jakarta Sans), the doodle icons, and no emoji.

**Bugs fixed**
- Typed text (pounds, place name, trainee name, sign name, Bin Doctor site) was wiped on every tap. It's now saved as you type.
- Toast messages often didn't appear. They now have their own element.
- "Start over" didn't clear the team roster. State now starts fresh each time.
- Streak dates used UTC, so they flipped to the next day in SF evenings. They use local time now, and an old streak shows 0.
- The .ics calendar file had unescaped commas.
- The photo picker forced the camera on Android, so you couldn't upload an existing photo.
- The quiz shuffle was biased. It's now a proper Fisher-Yates shuffle.
- Bin night switched to next week at 7 PM on the night itself. It now waits until midnight.
- Copy didn't work on plain http pages, so I added a fallback.
- Smaller fixes: "1 meals" wording, "–%" in Copy my impact, spreadsheet formula injection in CSV exports, big photos are shrunk to 1024px, and duplicate SVG ids.

**Mobile (390px):** I tested every tab at 390x844 with no sideways scroll. Changes:
- room for the iPhone notch and home bar
- 48px+ tap targets
- the 7 pickup-day buttons fit on one row
- toasts wrap
- a smaller Binnie on narrow screens

**Background:** It's now one fixed blended pastel mesh with a slow drift, faint background doodles, and a wavy underline under page titles. Before, the corner gradients were separated.

**New features**
- Sort Sprint: a 30-second sorting game in Train that saves your best score. There's a shortcut on Home.
- Bin night checklist: 4 items in Tools that reset weekly. Home shows the progress.
- Connect Base44 card in Tools: status, Sync now, Sign in.

**Base44**
- Created the app with the CLI and pushed the 4 entities, the `identify-item` function, and the site.
- The HTML auto-connects with the built-in app ID. It pushes local records first, then pulls all records.
- Tested live: a TrainingResult synced (test record then deleted), and the AI scan worked (a banana drawing came back as `banana`, about 17s).

## Round 2 (after the first push)

- **Installable and works offline.** A manifest, a service worker and a Binnie app icon. Add to Home Screen on iPhone or Install on Android. Pages load from the network first and fall back to the cache offline. Base44 API calls are never cached, and logs still save on the device and sync when back online.
- **Faster AI scan.** The photo sent to the AI is now 640px instead of 1024px, so it uploads and reads faster. Answers are remembered per photo (last 40), so the same photo is instant the second time.
- **7 more SF items (35 total):** tea bags and labeled compostable cups/forks (green), empty aerosol cans (blue), plastic forks and straws, rubber gloves, cigarette butts (black), and needles/sharps (special).
- Tested locally at 390px: service worker active, all 6 files cached, 35 items listed, no sideways scroll, AI cache hit on the second scan.
- **Checked on the live site (3:04 PM):** the service worker is active, all 6 files are cached, the offline copy is the new app, there are 35 items, and Base44 sync works.
- **Offline status (after that check):** the Home sticker says "Offline" when there's no internet, and Tools says logs are saved on the device. When the internet comes back, the app reconnects to Base44 and syncs what you logged offline by itself, with no reload. Tested locally by faking offline/online. Redeploy to put this on the live site.
- To try it on your phone: open the live link, then Share > Add to Home Screen (iPhone) or Install app (Android).

## Round 3: standout feature + demo (Dec 5, ~3:50 PM)

- **AI Bin Audit** (new `base44/functions/audit-bin`): in Bin Doctor, one photo of an open bin, and AI lists every known item inside. Then you get a contamination score, a fix list, and a feedback tag. Tested live: a drawn messy blue bin came back with all 5 items (bag, glass, pizza box, cardboard, can) in about 2s.
- **Hear it** (reads the answer aloud) and a **trilingual feedback tag** you can print.
- **Slides:** `site/slides.html` (live at /slides.html). Arrow keys or click to move.
- **Demo video:** `demo/binsomnia-demo.mp4` (1:45). Rebuild with `demo/build.sh`. It uses ElevenLabs if `ELEVENLABS_API_KEY` is in `.env.local`, otherwise the macOS voice.
- What other projects do vs us: RecycAI, Bin-Go and Trash Sorter classify one item per photo. We audit the whole bin and close the loop with the people using it.

## How to change and redeploy

1. Edit `site/index.html`.
2. Test locally: open the file in a browser. Add `?local=1` to the URL to skip the Base44 connection.
3. Deploy to Base44. The CLI is already logged in as your SJSU account.
   ```bash
   cd ~/Downloads/binsomnia-sf && npx base44 deploy --yes --no-build
   ```
4. Push to GitHub.
   ```bash
   cd ~/Downloads/binsomnia-sf && git add -A && git commit -m "your message" && git push
   ```

## Known caveats (read before demo)

1. **The AI scan is slow (~15 to 20s).** The button shows "Looking..." while it works. In the demo, upload the photo early and talk while it runs. If it fails, tap the item in the list.
2. **Data is fully public.** The entity rules allow anyone to read, create, update and delete with no login. That's fine for a demo but not for real use. To lock it down, change `rls` in `base44/entities/*.jsonc` and redeploy.
3. **The Base44 "User" entity was deleted.** The first entity push showed `Warning: Deleted: User`. The app doesn't need login, so nothing broke. If you ever want sign-in, add a User entity back in the Base44 dashboard.
4. **The AI function is public.** Anyone with the link can use your Base44 AI credits. Watch usage in the dashboard.
5. **Settings are shared.** The pickup day and place name are one shared record across all devices.
6. **Photos.** The Bin Doctor photo uploads to Base44 when a check is logged while online. Photos are not stored on the device.
7. **The Base44 badge.** The "Made with Base44" badge appears on the hosted site. That's Base44's own badge.
8. **Facts.** The SF rules and partner names come from your original file. Double-check edge cases at sfrecycles.org.

## Demo script (2 minutes)

1. **Home:** Binnie is sleepy, shows the stats and the bin-night countdown.
2. **Scan:** quiz mode on. Tap "Greasy pizza box" and guess Green. "Nailed it!"
3. **Scan with AI:** upload a photo and tap Identify with AI.
4. **Bin Doctor:** pick Blue, tap Plastic bags + Cardboard + Glass for a 67% score and a fix list. Log it.
5. **Train:** run the quiz, show the certificate, then Sort Sprint.
6. **Donate:** tick the 4 safety checks, log 6 lb, copy the pickup request, export CSV.
7. **Tools:** checklist, calendar reminder, print the trilingual sign and the impact report.
8. Open the same link on a second phone. The logs are synced through Base44.

## Ideas if you have time

- Lock down the RLS and add sign-in, per building or team.
- Make the AI faster still (the Base44 LLM call itself is most of the wait).
- Add more SF items to `ITEMS` in `site/index.html` (check each at sfrecycles.org first).
