# Binsomnia SF

Binnie the bin can't sleep until San Francisco's bins are sorted right.

Binsomnia SF is a mobile-first app that helps San Francisco cafés, offices, and apartment buildings sort waste into the right bin, train their staff, and donate surplus food.

**Live app:** https://binsomnia-sf-7899f924.base44.app

## Features

- **Scan:** snap a photo and the AI picks the item from 35 SF items and tells you which bin it goes in. You can also search, filter by bin, or use "guess first" quiz mode.
- **Bin Doctor:** open a bin, tap what's inside, and get a clean score and a fix list. It also shows a score trend and exports CSV.
- **Train:** a 6-item quiz with a pass mark of 5/6, a team roster, and a printable certificate. There's also Sort Sprint, a 30-second sorting game.
- **Donate:** a food safety checklist, a donation log for SB 1383 records, SF partners, a copyable pickup request, and CSV export.
- **Install it:** add it to your home screen from the browser. It opens offline and shows Binnie as the app icon.
- **Tools:** set your pickup day, add a weekly bin-night calendar reminder (.ics), use a weekly bin-night checklist, print a trilingual bin sign (English, Español, 中文), print an impact report, and see the special-handling list.

The SF rules come from SF Environment and Recology guides. Batteries go in a clear sealed bag on top of the black bin, plastic bags never go in blue, and greasy pizza boxes, bones and shells go in green.

## How it's built

- `site/index.html`: the whole app in one HTML file (vanilla JS, no build step). It saves to the device and syncs to Base44 when it's online.
- `site/manifest.webmanifest`, `site/sw.js`, `site/icons/`: install and offline support. Pages load from the network first and from the cache when offline. Base44 API calls are never cached.
- `base44/entities/`: BinCheck, Donation, TrainingResult, and Settings.
- `base44/functions/identify-item/`: a backend function that calls Base44 `InvokeLLM` on the uploaded photo and returns the closest item.

## Run and deploy

```bash
npx base44 login
npx base44 deploy --no-build
```

To try it locally, open `site/index.html` in a browser. Add `?local=1` to the URL to skip the Base44 connection.
