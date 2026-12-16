# Ignite Camp 2026 photos

A static photo site for parents during Ignite Camp, run by Latter Glory Ministries at Word of Life International School, Kitende, 13–19 December 2026.

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8765
```

`index.html?still` turns the scroll scenes off. That is the same page phones get when they prefer less motion.

## Add a day's photos

Day 1, Day 2 and Day 3 already have photos. Day 4 through Day 7 are in the day picker with empty albums. You only edit `gallery.js`. The “See the latest photos” button follows whichever day has photos.

For each new frame number (the `####` in the camera file, without leading zeros in the list):

1. `assets/photos/1s3a####.webp` — the picture in the viewer.
2. `assets/photos/1s3a####.jpg` — what Share and Download send. Same frame as the webp.
3. `assets/photos/1s3a####-thumb.webp` — the small picture in the album grid.

Pick one frame as the cover and also save `assets/tiles/####.webp` (a portrait crop, about 576×720). The day card and the album row use that tile.

Then, in the `days` array in `gallery.js`, set that day’s `ids` to the real frame numbers and `cover` to the tile’s number. Day 4 is the empty one to fill next. The numbers below are only the shape of the edit:

```js
{ key: "day-four", name: "Day 4", week: "Wednesday", date: 16, cover: 1234, ids: [1234, 1235] },
```

Bump the `?v=` on `gallery.js` in `index.html` so phones don’t keep the old script.

Day 1 is the only day split into activity albums (`Out on the field`, `Worship`, and the rest). Those rules live in the `albums` array and only read Day 1 frame numbers. A later day does not need an entry there: once its `ids` list is non-empty it becomes one album.

Leave the phone numbers and the name Latter Glory Ministries as they are.

## What’s in the folder

- `index.html`, `styles.css`, `gallery.js` — the page.
- `assets/photos` — viewer, download and thumbnail files.
- `assets/tiles` and `assets/wide` — crops used on the page.
- `assets/clips` — the short videos.
- `assets/og-cover.jpg` — the WhatsApp and link-preview image.
- `favicon.ico`, `robots.txt`, `sitemap.xml`.
