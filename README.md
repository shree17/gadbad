# Gadbad

A daily swap puzzle. Five things, jumbled into a secret order. Tap two to swap them; after each swap you see how many are in the right place. Find the order in 10 swaps. A new themed set every day at local midnight.

Play: https://shree17.github.io/gadbad/

## How it works

- Plain HTML, CSS and JavaScript. No build step, no server, no tracking.
- Hosted free on GitHub Pages from the `main` branch. Push to `main` and the site updates in about a minute.
- Stats, streaks and today's progress are saved in each player's browser (`localStorage`).
- Works offline and can be added to a phone's home screen.

## Files

| File | What it is |
| --- | --- |
| `index.html` | Page layout |
| `css/styles.css` | Styling (light and dark) |
| `js/themes.js` | The daily themed sets. Day #1 uses the first, day #2 the second, and so on, then it loops. |
| `js/i18n.js` | All on-screen text, ready for translations |
| `js/app.js` | Game logic |
| `sw.js` | Offline support |
| `manifest.webmanifest`, `img/` | App icon and share preview image |

## Adding themes

Add new entries to the **end** of `js/themes.js` (reordering changes which set each day gets). Each theme has 6 items with distinct emoji. Puzzles use the first 5 (puzzles #2 to #7 used all 6), so the sixth is a spare. Don't reorder or replace existing items: saved games refer to items by position. The rules for each puzzle number are in `rulesFor` in `js/app.js`. Stick to emoji from 2019 or older so they show up on older phones.

## Adding a language

Copy the `en` block in `js/i18n.js`, give it the language code (for example `es`) and translate the values. Players whose browser is set to that language get it automatically; you can preview with `?lang=es`.

## Testing

Run a local server from this folder and open http://localhost:8000:

```bash
python3 -m http.server 8000
```

Add `#reset` to the URL to clear your saved stats in that browser.
