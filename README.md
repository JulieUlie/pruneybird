# Pruneybird

A cosy one-button rhythm game about a parrot growing up. You hatch an egg, name the baby green-cheeked conure inside, and preen along to her rhythm in a gamer living room you share with a blonde streamer (that is you, on the sofa with a cat-ear headset and a laptop).

Live: https://pruneybird.julietous.workers.dev/

## How it plays

- **Hatch her.** Tap the egg four times, watch the shell crack, and give her a name (leave it empty and she is called Piko).
- **One button does everything.** A golden light marks the cosy spot. Press the button and she flies there; press it again in time with the closing rings to preen. Space, Enter, or a tap on the room works too.
- **Nothing to look after.** There are no hunger or energy bars and nothing runs down while you are away. A missed beat only costs some fun and your streak.
- **She grows up.** Feathers take her from fluffy hatchling to fledgling to grown-up bird in 8 levels. Every level opens a new perch with its own rhythm: your shoulder, the sofa, the TV, inside the cage, the cage top, the play stand, the lamp and the curtain rod. After that you collect golden feathers.
- **She learns a song.** Each level adds notes to her tune. At 100% fun she sings as much as she knows, bonus feathers rain down, and the sky moves on from sunny to cloudy to night.
- **Click her for a close look.** The view zooms in and her details open: portrait (click it for head scritches, drag it to turn her round), name, streak, stars per perch and her song.
- **Droppings.** Every 5 minutes of play she leaves one. Click it to clean up; the golden light skips a dirty perch.
- **Little switches.** The lamp, the TV and the window can be clicked.

Progress is kept in your browser's local storage.

## How it's built

- One static page, `site/index.html`, with plain JavaScript and inline SVG. No build step, no libraries.
- The conure is drawn in code at three ages. Feathers and down are generated strand by strand and cross every border, so head, wing, breast and tail read as one body. Animated parts pivot around their own origin and poses are CSS classes. On your shoulder her toes curl over the sleeve.
- The room and the streamer are painted in calmer colours on purpose, so the bird is the most colourful thing on screen. `scripts/streamer.cjs` generates the streamer.
- **Sounds are made, not recorded.** Croaks, tiny roars, beak grinding, chatter, chirps, whistles, squawks and grumbles are built sample by sample with random settings (Web Audio API), so no two are the same. What you hear depends on her age and her mood.
- The rhythm follows the clock instead of the frame rate, and slowly learns the delay of your screen, which helps on TVs.
- Speech bubbles grow letter by letter. With reduced motion switched on, they appear in one go.

## New in v3: in the round (26 Dec 2026)

Drag her portrait in the details to turn her 360 degrees: a second bird, built feather by feather on a solid body for every age, takes over from the painting and hands back when she comes to rest. Also new: dust in the sunbeam, moonlight, her shadow while she flies, loose down, and shell pieces with warm light when she hatches.

## What changed (29 Dec 2026)

- On a desktop screen the line under the room fits on the screen instead of being cut off at the edge; the room is a little smaller for it.
- A favicon and home-screen icon of the bird, a page of its own for unknown addresses, and a link to the other apps.
- The dark outline of the logo is now a copy behind the letters. It looks the same, and accessibility checks see the real letter colours.

Turning her portrait now follows the clock instead of the number of frames, so she turns back just as fast on a slow phone.

## Structure

```
site/index.html         the whole game
site/og-20261226b.jpg    share banner
site/404.html           page for unknown addresses
site/favicon.svg        the icon; apple-touch-icon.png is the same drawing at 180 px
site/_headers           response headers (Cloudflare)
scripts/og.mjs          renders the share banner
scripts/shoot.mjs       renders the intro, the room and each age for review
scripts/streamer.cjs    generates the streamer artwork
wrangler.jsonc          Cloudflare Worker config (serves ./site)
```

## Run locally

Open `site/index.html` in a browser, or serve the folder:

```
npx http-server site -p 8141
```

The render scripts borrow the Playwright install of the ApplyTrack app in the same workspace.

## Tests

51 Playwright tests: `npm install`, then `npm test` (`PORT=8142 npm test` runs a second set next to it). GitHub Actions runs them on every push.

- **Intro:** hatching by tap and by space bar, naming, the name kept from version 1, and saves that survive a reload.
- **Play:** a round preened in time and a round missed, flying to the golden light, new levels and ages, the song at 100% fun, droppings, golden feathers, damaged saves, and nothing running down while you are away.
- **Room:** her details, renaming, starting over, the switches by keyboard, the sound button, and axe accessibility scans.
- **The page around it:** head tags and icons, the 404 page, the link to the other apps, the line under the room on desktop screens, and axe with best practices.
- **Screen formats:** the egg, the room and her details on 13 common phones, tablets and desktop screens.

They found two problems, both fixed: the lamp and the TV were too small to tap on phones, and the star ratings had no role for screen readers.

## Deployment

```
npx wrangler deploy
```

Publishes `./site` to pruneybird.julietous.workers.dev.
