# Pruneybird

A cosy virtual pet game in the browser. You look after **Piko**, a green-cheeked conure, in a gamer living room you share with a blonde streamer (that is you, on the sofa with a cat-ear headset and a laptop), and the main goal is to find the comfiest spots for Piko to preen.

Live: https://pruneybird.julietous.workers.dev/

## How it plays

- **Fly between 8 perches:** a sunny play stand, the curtain rod, the top of the cage, inside the cage, the back of the sofa, your shoulder, the top of the TV and the lamp shade. Click a ring in the room or a row in the journal.
- **Preen in good spots.** Every spot scores light, cosy warmth, calm, being near you and safety. The sky (sunny, cloudy, night) and the lamp, TV and ceiling fan change those scores. A preen is rated 1 to 5 feathers; in a bad spot Piko gets startled and says why.
- **Your shoulder is the best spot.** Preening there gives a bonus, and only near you can you give head scritches that clear the pin feathers Piko can't reach.
- **Pet care:** food, fun, energy and plumage go down over time. Feed, play, mist (a wet bird preens better) and nap. A daily goal of 3 comfy preens, a bond level (with points toward the next level) and a preen-spot journal.
- **Piko's details:** click Piko to open a popup on the right with the close-up portrait (click it for head scritches), the stats, how comfy the current spot is and the journal. Escape or the close button hides it again.
- **Droppings:** every 5 minutes Piko leaves a dropping where she's perched. Click it to clean up (bond +1). Droppings make that spot less comfy until you do.
- **Singing:** when fun reaches 100%, Piko sings a short original whistle tune with music notes floating up.
- **Bird safety:** Piko won't fly while the ceiling fan is on, and a lit lamp is too hot to perch on.

Progress is kept in your browser's local storage. Piko never dies.

## How it's built

- One static page, `site/index.html`, with plain JavaScript and inline SVG. No build step, no libraries.
- The conure is drawn in code: soft painted colour fields, blurred light and shade, generated feather tips, barbs and flight feathers. Every animated part (head, wing, flight wings, tail) is wrapped so its pivot is the local origin, and poses are CSS classes (`preen`, `fly`, `scritch`, `sleep`, `dance`, `eat`, `startle`, `wet`, `sing`, `poop`).
- The room and the streamer are painted the same way, in calmer colours on purpose, so Piko is the most colourful thing on screen.
- Two stacked SVG layers: `#room` holds the painted scene, `#live` holds everything that moves or can be clicked (Piko, droppings, cage front, perch rings).
- At night the room is darkened through a mask with pools of light around the lamp, the TV, the ring light and the neon sign.
- Chirps, the plop and Piko's song are made with the Web Audio API.

## Structure

```
site/index.html         the whole game
site/og-20261222.jpg   share banner
scripts/og.mjs          renders the share banner
scripts/shoot.mjs       renders close-ups of the bird for review
wrangler.jsonc          Cloudflare Worker config (serves ./site)
```

## Run locally

Open `site/index.html` in a browser, or serve the folder:

```
npx http-server site -p 8141
```

The render scripts borrow the Playwright install of the ApplyTrack app in the same workspace.

## Deployment

```
npx wrangler deploy
```

Publishes `./site` to pruneybird.julietous.workers.dev.
