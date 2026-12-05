# Connecting Binsomnia SF to Base44

The HTML app works on its own and saves to the device. When it's connected to a Base44 app, it also:
- syncs BinCheck, Donation, TrainingResult and Settings records, so every phone sees the same logs
- turns on **Identify with AI** in Scan (it uploads the photo with `UploadFile`, then calls `InvokeLLM` with the image to pick the closest item)

## 1. Create the Base44 app and its entities

In Base44, create an app and add these entities. Field names must match exactly.

| Entity | Fields |
|---|---|
| **BinCheck** | site (text), bin (text: recycle / compost / landfill), items_seen (array of text), wrong_items (array of text), clean_score (number), photo (text, file URL), date (text, ISO date) |
| **Donation** | pounds (number), food_type (text), recipient (text), date (text) |
| **TrainingResult** | name (text), score (number), date (text) |
| **Settings** | place_name (text), pickup_day (text, e.g. "Tuesday") |

Open each entity's permissions to whoever should use the app. If you want users to sign in, leave them at "logged-in users"; the app has a **Sign in** button for that.

## 2. Connect

Copy the app ID from Base44 (it's in the app URL and in the dashboard). Then do one of these:
- open the HTML and go to **Tools > Connect Base44**, paste the ID, and tap **Connect**, or
- open the page with `?b44=YOUR_APP_ID` at the end of the URL. It connects on load, which is handy for the demo link.

The ID is saved on the device. **Sync now** sends local records, then pulls everything back.

## 3. Or rebuild it natively in Base44

Paste this prompt into Base44 with the HTML attached:

> Build "Binsomnia SF", a mobile-first app (designed at 390px) that helps San Francisco cafés, offices, and apartment buildings sort waste right, train staff, and donate surplus food. Match the attached HTML design exactly. The background is one soft, fixed pastel mesh where pink #FFC6D6, lilac #D9CCFA, peach #FFD5BE and mint #C8F0DE blend into each other, with no separate corner blobs. Add a grain texture, faint line doodles (sparkles, squiggles, leaves) in the background, 3D cards with a solid bottom shadow, pressable buttons, line doodle icons, and a wavy pink underline under page titles. Fonts are Baloo 2 for headings and Plus Jakarta Sans for body text. No emoji. The mascot "Binnie" is a sleepy purple bin who wakes up and smiles as scores improve.
>
> Bins: Blue recycle, Green compost, Black landfill, Special handling. Use the item list and how-to text from the HTML.
>
> Entities: BinCheck (site, bin, items_seen, wrong_items, clean_score, photo, date), Donation (pounds, food_type, recipient, date), TrainingResult (name, score, date), Settings (place_name, pickup_day).
>
> Pages on a bottom tab bar: Home, Scan, Doctor, Train, Donate, Tools.
> 1. Home: Binnie, stats (sort accuracy, average clean score, meals donated, streak), a bin-night countdown with checklist progress, 4 big tiles, and a Sort Sprint shortcut.
> 2. Scan: upload or take a photo, then use InvokeLLM with the image to pick the closest item from the item list and show its bin and how-to. Also add search, bin filters, and a "guess first" quiz mode.
> 3. Bin Doctor: pick a bin, tap the items seen inside, show the clean score and a fix list, save a BinCheck with the photo, and show the score trend plus a CSV export.
> 4. Train: 6 random items per quiz, pass at 5/6, a team roster, and a printable certificate. Add Sort Sprint, a 30-second game that sorts as many items as possible and saves the best score.
> 5. Donate: a 4-item food safety checklist that must be complete before logging, pounds and food type, partners (SF-Marin Food Bank, Food Runners, Replate, Copia), a copyable pickup request message, a log, and a CSV export. Meals = pounds / 1.2.
> 6. Tools: pick the pickup day, download a weekly bin-night calendar reminder (.ics), add a weekly bin-night checklist, print a bin sign in English, Spanish, and Chinese, print an impact report, and show the special-handling list.
