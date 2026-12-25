# Homebody

Build a room, decorate it, make your own cat or dog, and watch them settle in.

**A concept by Tidewright.** The brand, rooms, pets and names are invented, and nothing is for sale. The page collects nothing: your room is saved only in your own browser, and a shared link carries the whole room inside the link itself.

## What you can do

- Name your room, or leave it unnamed.
- Start from one of three rooms, an empty one, or three photos of your own room.
- See the price of everything, the running total, and the room as it was before.
- Open each thing's own shop page (`shop.html?i=teddy`), or order the lot in one tap. The shop is a demonstration: it takes no money and no details.
- Paint the walls, choose wallpaper, floor and curtains.
- Add, drag, turn and recolour 34 pieces of furniture. Things stand on tables, hang on walls and never overlap.
- Make a cat, a curly-tailed dog, a corgi or a spaniel, with ready coats or your own markings.
- The pet works out where it can walk, jump, sit and sleep in the room you built. Tap it to stroke it, tap the floor to call it, tap the ball to roll it.
- Slide from morning to night. The daylight, bounced light and lamps are worked out again after every change.
- Save a 3:4 picture or copy a link to the room.
- English and simplified Chinese.

## What the photos do, and what they don't

The browser reads the main wall and floor colours from each photo and looks for windows (`js/photos.js`). It suggests a shape, and the visitor confirms it and ticks the furniture. It does not recognise furniture or measure the room: that would need a paid 3D or vision service. The three sample photos show our own invented room, whose furniture list is prepared in `js/rooms.js`. Photos never leave the device.

## Run it

Any static server works: `python3 -m http.server`, then open the page. There are no outside services.

To change the code: `npm install`, then `npm run build` (runs the tests, then bundles `js/` into `app.js`).

Address options: `?lang=en|zh`, `?hour=0..1`, `?start=0|1|2`, `?seed=n`, `?tier=s|l`, `?film` (holds the clock so frames can be stepped), `?flat` (the version without 3D).

## How it was made

- `models/`: furniture modelled in Blender with Python (`bpy`).
- `pets/`: each animal is sculpted in Python as one soft shape, with a skeleton, eight poses and a walk. The coat is drawn hair by hair in the browser.
- `js/layout.js` and `js/life.js` hold the rules (what fits where, where the pet can go) with no drawing code, tested in `tests/`.
- `js/light.js` works out the light in the room on the graphics chip.
- `tools/thumbs.py` draws the button pictures with the site's own engine; `tools/touch.py` presses every button on a phone-sized screen, and `tools/own_photos.py` checks photos, basket and shop.
- `js/shop.js` holds every price; `js/shop-page.js` draws the shop pages; `tools/sample.py` takes the sample photos.

## Licences

- [three.js](https://threejs.org), MIT: `fonts/three-license.txt`
- Caprasimo and Figtree typefaces, SIL Open Font License: `fonts/`
