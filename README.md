# Travel Log

A phone-first web app for logging work trips: dates, flights (including connections), costs, receipts and site photos. You install it on your home screen like a regular app. Your data lives in a Google Sheet and Google Drive that you own.

**Live app:** https://travel-tracking.github.io/travel-log/

---

## What it does

**Trips**
- Log a trip with the job name, client, location, dates, status, crew, equipment and notes.
- Your next trip, or the one you're on now, shows as a **boarding pass** with its route, flight times and confirmation number. Each trip's flights show the same way.
- **Upcoming / Past / All** tabs and a yearly summary (trips, days on site, total spent).
- Search across jobs, clients, locations, flight numbers, airports and confirmation numbers.
- Edit or delete a trip. Deleting also removes its flights and costs. Uploaded files are kept.

**Flights**
- Separate **departing** and **return** flights, each with any number of connections.
- Layover times are calculated as you type, with a warning if a connection leaves before the previous leg lands.
- Times are entered in each airport's local time, so layovers stay accurate across time zones.
- Filled-in connections fold to one line ("Leg 2 · AA2210 · CLT → AUS") to keep the form short.

**Costs, receipts and photos**
- **Snap a receipt** with the phone camera, or choose a photo or PDF. You can log its cost in the same step.
- Costs by category, with a running total per trip. Costs that have a receipt show a paperclip. Tap a cost to edit or delete it. A cost can carry a note, and can be saved with **Amount not known** (left out of totals), e.g. fuel paid by card with no receipt.
- **Expense notes** per trip (on the trip form) print on the expense report.
- **Mileage** per trip: look up a drive with Google Maps (from, stops, to, round trip), enter odometer readings, or type the miles. Each drive has a date, vehicle (rental, personal or company) and purpose. An optional **Mileage rate** (app menu) turns personal-car miles into a dollar amount on the report; without it, miles are just tracked. Route lookups need a connection; saving a drive works offline. **Save and add another** keeps the sheet open for the next drive, starting where the last one ended. **Repeat on other days** (on an existing drive) copies it to any of the trip's other days.
- Remove a wrong receipt, photo or flight document from a trip from its viewer. The file stays in Drive.
- **Expense report** per trip (trip ⋯ menu): costs, totals by category and the receipt pictures on a clean page. Print it, save it as a PDF, or download a CSV spreadsheet.
- **Add flights to my calendar** (trip ⋯ menu): downloads a calendar file with the trip dates and each flight at the airport's local time.
- Site photos on each trip.
- Photos are shrunk before upload, so they go through faster on a weak signal.
- **Flight documents:** attach e-tickets, itineraries or booking screenshots to a trip's Flights section, kept separate from receipts. You can view them from the trip, or from the edit screen while you type the flights in.
- Receipts, photos and flight documents open inside the app, even though the Drive files stay private.

**Share a view link**
- Send someone a read-only link to **one trip** or **all trips**. It opens in any browser, with no install and no key to type.
- They see flights, costs, receipts and photos, but can't change anything. The server refuses edits from a view link, whatever the app shows.
- Each link ends after 1, 7 or 30 days, or never, and can be turned off at any time from the app. Turning one link off doesn't affect any other link or your own access.
- Opening a view link on your own phone leaves your full access as it is.

**Installing**
- A few seconds after you sign in, the app offers to install itself. Chrome and Edge show an **Install** button; on an iPhone or iPad it shows the Share → Add to Home Screen steps. **Not now** asks again in 14 days; **Don't ask again** stops it. **⋯ → Install app** is there any time it isn't installed yet. View links never ask.

**On a computer**
- The same link works in any desktop browser, and Chrome or Edge can install it as a desktop app.
- In a window 1000 px or wider, the trip list stays on the left and the open trip shows on the right. Clicking another trip swaps it in place.
- The trip's buttons (Add receipt, + Cost, Edit, Share) sit beside its title. Pop-ups open as centered dialogs.
- The edit form shows trip details and operations on the left and flights on the right, with each leg's airline, flight and airports on one row.
- Drag files from your computer onto **Photos**, **Receipts** or **Flights**. A dropped receipt opens the receipt dialog, so you can add its cost.
- **Ctrl+S** (⌘S on a Mac) saves the trip form. **Esc** closes the top dialog. If the form has unsaved changes, press Esc twice to discard them.
- A narrower window switches back to the phone layout.

**Built for the field**
- **Light and dark modes.** Auto follows the phone's setting, or you pick one in the menu.
- High-contrast colors. Body text is at least 15:1 and every text color at least 5.8:1, meeting the WCAG AAA standard in most places.
- Atkinson Hyperlegible, a typeface designed for readability, with a slashed zero so `0` and `O` can't be confused in confirmation codes.
- Large tap targets (48 px+) and 16 px minimum body text.
- **Works with no signal:** the app opens offline with your last saved copy. New trips, costs, receipts, photos, edits and deletes made offline are kept on the device and sent in order when the connection returns. A banner shows how many changes are waiting.
- The phone's back button or swipe closes the top screen instead of leaving the app.

---

## How it works

```
Phone (this app, hosted on GitHub Pages)
        │  HTTPS, access key on every request
        ▼
Google Apps Script web app  ──►  Google Sheet  (Trips · Flights · Costs tabs)
                            ──►  Google Drive  (Receipts, Images and Flight documents folders)
```

- **This repo** holds only the app's front end: `index.html`, the icons, `manifest.webmanifest` and `sw.js`. It contains **no data and no access key**.
- **The back end** is a Google Apps Script project (`Code.gs`) attached to the Google Sheet. It is not stored in this repo.
- **Access keys** live in the script's Script Properties. Each device enters its key once, and the app stores it on that device only.
- Company names, trip details, costs and files only come back from the script after a valid key.
- The script's web address serves no page of its own: visiting it in a browser shows only a status line. Everything goes through the app with a key.

### Sheet layout

| Tab | One row per | Columns |
|---|---|---|
| `Trips` | trip | ID, Job Name, Client, Location, Date Start, Date End, Status, (legacy flight columns), Equipment, Crew, Notes, Image IDs, Receipt IDs, Flight Doc IDs, Owner (blank = the owner; otherwise the person's ID), Expense Notes |
| `Flights` | flight leg | Trip ID, Direction (Depart/Return), Leg, Airline, Flight No, From, To, Departs, Arrives, Confirmation |
| `Costs` | cost | Trip ID, Date, Category, Description, Amount (blank = not known), Receipt ID, Cost ID (filled in automatically), Note |
| `Mileage` | drive | Trip ID, Drive ID, Date, Vehicle, Method, From, Stops, To, Round Trip, Odometer Start, Odometer End, Miles, Purpose |

You can edit the sheet by hand at any time. The app picks up changes on its next sync. Don't reorder or rename columns, because the script reads them by position.

---

## Setup

1. **Back end.** Paste `Code.gs` into the Apps Script project attached to the sheet and save.
   - Set your key: type it into `MY_KEY` at the very top of `Code.gs`. It needs at least 10 characters, and a few words works well. Or leave `MY_KEY` empty, run **createApiKey** once, and copy the generated key from the Execution log.
   - Then **Deploy → Manage deployments → Edit → New version** (*Execute as:* Me · *Who has access:* Anyone).
2. **Connect the app.** Set `API_URL` near the top of the script in `index.html` to the web app URL (it ends in `/exec`).
3. **Hosting.** In this repo: **Settings → Pages → Deploy from a branch → `main` / root**.
4. **Install on a phone.**
   - iPhone: open the live link in Safari → Share → **Add to Home Screen**.
   - Android: open it in Chrome → ⋮ → **Install app**.
   - Open the app from the home screen and enter the access key.

### Access keys

Your own key goes in `MY_KEY` at the top of `Code.gs`. Capital letters, spaces and dashes don't matter when you type it.

After **10 wrong keys within 10 minutes**, the server stops checking keys for 10 minutes. Your own key is refused during that time too, so nobody can keep guessing.

| Script function | What it does |
|---|---|
| `createApiKey` | Creates or replaces a generated key for the name in `KEY_NAME`, and logs it |
| `revokeApiKey` | Removes the key for `KEY_NAME`. That device is locked out on its next request |
| `listApiKeys` | Logs whose keys exist (not the keys themselves) |

`KEY_NAME` is the owner's name as shown in the app. **⋯ → Sign out on this device** switches keys on a device.

**View links** are made in the app: use **⋯ → Share a view link** for all trips, or the trip's **⋯ → Share this trip**. The same sheet lists active links with **Copy** and **Turn off**. Each link is its own read-only key, stored in Script Properties under a name that starts with `view:`. Links that ended more than 30 days ago are cleared out automatically.

### Other people

The owner (the `MY_KEY` holder) adds people in the app under **⋯ → People**:

- **Add a person:** enter their name, then type a key or tap **Make one up**. The app gives you a sign-in link to text or email them. Opening it signs them in, and the key is shown only that once.
- **Privacy:** each person sees only their own trips, costs, receipts, photos and view links. The server checks this on every request. Neither they nor the owner can see another person's trips in the app.
- **Companies:** the first time someone opens the app, they add their own companies under **⋯ → My companies**. Everyone has their own list. A company's code is part of trip IDs, and IDs stay unique across everyone because numbering is shared per code.
- **Keys:** people can replace their own key with **⋯ → Change my key**. Keys are stored only as salted hashes, so even Script Properties doesn't reveal them. If someone loses their key, **New key** on the People screen sets a new one.
- **Turn off / Turn on:** stops or restores a person's key right away. It also stops their view links. Their trips and files stay put.
- **Remove:** for someone already turned off. Deletes their trips (with those trips' flights and costs) and their view links, and frees their name and key for reuse. Their uploaded files stay in Drive, and their folder is renamed "(removed <date>)".
- **Where their data lives:** uploads go to `People/<Name> (<id>)/` inside the owner's Drive folder. Trips are rows in the owner's Sheet (Owner column), so the owner can see them in the Sheet itself.

---

## Updating

| What changed | Where | Then |
|---|---|---|
| Trip data | The Google Sheet | Nothing. The app syncs on open, on **Refresh**, and when you return to it after 5+ minutes |
| Back-end logic (`Code.gs`) | Apps Script | **Deploy → Manage deployments → Edit → New version**. The URL stays the same |
| App look or features | This repo | Bump `CACHE` at the top of `sw.js` (`travel-log-v1` → `v2`). Phones update the next time the app opens online. On iPhone, close and reopen it |

If a change touches both, update `Code.gs` first, then the app.

---

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole app: layout, styles and logic |
| `sw.js` | Service worker. Caches the app so it opens offline |
| `manifest.webmanifest` | App name, icons and colors for home-screen install |
| `icons/` | Home-screen, maskable and favicon icons |

## Troubleshooting

| Message | Fix |
|---|---|
| "This app isn't connected yet" | `API_URL` in `index.html` is still a placeholder |
| "Unexpected answer from the server" | The URL must end in `/exec` (not `/dev`), and the deployment must be set to *Anyone* |
| "Access key not recognized" | Check `MY_KEY` at the top of `Code.gs` (and that you deployed a new version after setting it). `listApiKeys` shows which keys are active |
| "Too many wrong keys were tried" | Wait 10 minutes, then enter the key again |
| "No connection to the server" | No signal. The app shows the saved copy and syncs later |
| Changes to `Code.gs` don't show up | Deploy a **New version** after every change |
