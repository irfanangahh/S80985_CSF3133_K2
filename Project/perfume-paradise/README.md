# Perfume paradise: home page

Plain HTML, CSS and JavaScript. No build step, no dependencies.

## Setup

1. Put this folder anywhere in your project (for example `D:\projects\perfume-paradise`).
2. From the folder, run `sh scripts/fetch-icons.sh` once to download the icons.
   If a link has expired, export the icons from Figma into `assets/icons/` using the same file names.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.

## Folder layout

    perfume-paradise/
      index.html            home page markup
      css/
        tokens.css          colours, fonts, spacing
        base.css            reset, focus, utilities
        components.css      header, buttons, footer
        home.css            hero, categories, featured collections
      js/
        nav.js              mobile menu, footer year
        hero.js             hero carousel
      assets/
        icons/              SVG icons from Figma
        images/             put real hero and category photos here
      scripts/
        fetch-icons.sh      icon download helper

## Replace later

- Hero art: swap each `.hero__art` block for an `<img>` of a product photo.
- Category tiles: replace `.category__image` with an `<img>` per tile.
- Links to products.html, about.html, customer-care.html, promotion.html, settings.html and cart.html
  point at pages that do not exist yet.
