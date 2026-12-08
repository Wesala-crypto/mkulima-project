# Mkulima (React + Vite + Three.js)
1. Install Node.js 18+ from nodejs.org
2. In this folder run: npm install
3. Then run: npm run dev   (open the link it prints)
Edit listings in src/data.js. Put your intro video at public/assets/mkulima-intro.mp4.


# Mkulima

An interactive agricultural marketplace website that connects farmers with buyers. Its centrepiece is one real-time 3D produce basket that travels down the page as you scroll.

> **Demo status:** All listings, sellers, locations and the cart are placeholder demo data. There is no backend, checkout, payment or seller registration yet. Nothing on the site represents real farmers, prices or stock.

## What it does

1. **Intro:** a short logo reveal (with an optional intro video) that can be skipped.
2. **Hero category carousel:** five categories (Fresh Produce, Grains & Cereals, Dairy & Animal Products, Poultry & Livestock, Farm Inputs & Supplies) shown as 3D baskets on an arc. Change category by dragging, clicking, using the Next button, the left and right arrow keys, or autoplay. The new category colour expands from behind the centre basket.
3. **How Mkulima Works:** a horizontal, scroll-driven section with four steps. Scrolling down slides the steps from side to side; the step buttons also jump between them.
4. **Marketplace:** filterable product cards with a demo cart. The selected basket lands exactly on the card for its category.
5. **Join Mkulima:** separate paths for farmers and buyers (the farmer path is a placeholder popup for now).

## Tech stack

- React 18 and Vite
- Three.js (pinned to r128) for the 3D basket, drawn on one shared WebGL canvas
- Plain CSS with custom properties (no UI framework)
- Fonts: Archivo Black, Inter, DM Mono (Google Fonts)

## Run it locally

You need [Node.js](https://nodejs.org) 18 or newer.

```
npm install
npm run dev
```

Open the link the terminal prints (usually `http://localhost:5173/`). To make a production build, run `npm run build`; the output goes to `dist/`.

## Project structure

| File | What it controls |
|---|---|
| `src/data.js` | Product listings, category names and colours, the four "How It Works" steps |
| `src/App.jsx` | Page markup and React state: intro, nav, hero text, filters, cart, popups |
| `src/engine.js` | Carousel dragging, scroll animation, and how the basket travels between sections |
| `src/basket.js` | The 3D basket and its contents for each category |
| `src/styles.css` | All styling, colours and responsive layout |
| `public/assets/` | Your images and the optional intro video |

## Customising

- **Listings:** edit the `DATA` array in `src/data.js`. Add `img:'/assets/your-photo.jpg'` to a listing to use a real photo.
- **Colours:** edit the variables at the top of `src/styles.css`. Category colours are also set in `src/data.js`.
- **Intro video:** place it at `public/assets/mkulima-intro.mp4`. If it is missing, the site goes straight to the logo reveal.

## Accessibility and motion

- Keyboard-operable carousel, visible focus states, and live announcements for category changes and the cart.
- With `prefers-reduced-motion` enabled, the intro is skipped, autoplay is off, and the idle floating, produce storm, card tilt and flying-cart animation are disabled.

## Known limitations

- No real data source: connect a backend before showing real listings or prices.
- The cart is front-end only and has no checkout.
- The 3D basket is built from simple shapes, not photographic models.
- Needs a browser with WebGL; without it the page still works but the basket does not appear.

## Licence

Not yet chosen. Add a licence file before sharing the code publicly.
