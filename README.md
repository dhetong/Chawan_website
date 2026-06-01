# Chawan Studio Website

Static website for a Japanese teapot and tea ware shop. It is inspired by boutique tea retail sites such as Japanese Tea HK, with sections for featured products, collections, story, care guidance, and enquiries.

## Open the Website

Open `index.html` in your browser. No build step is required.

If you prefer a local server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Project Structure

```text
.
├── index.html
├── styles.css
├── README.md
├── assets/
│   └── hero-teapots.png
└── scripts/
    ├── main.js
    └── products.js
```

## Customize Products

Edit product entries in `scripts/products.js`. Each product looks like this:

```js
{
  id: "tokoname-black-kyusu",
  name: "Tokoname Black Kyusu",
  category: "Kyusu",
  price: "$128",
  capacity: "240 ml",
  clay: "Tokoname red clay, black reduction finish",
  filter: "Sasame ceramic filter",
  image: "assets/hero-teapots.png",
  imagePosition: "58% 58%",
  description: "Product description...",
  notes: ["Best for sencha", "Single-hand pour"],
  available: true
}
```

Important fields:

- `id`: Unique product slug. Use lowercase words separated by hyphens.
- `category`: Used by the filter buttons. Current categories are `Kyusu`, `Shiboridashi`, and `Set`.
- `image`: Path to the product image.
- `imagePosition`: Adjusts the crop inside product cards and detail popups.
- `available`: Set to `false` for sold-out pieces.

To add a product, copy an existing object, paste it inside the array, update the fields, and keep a comma between products.

## Add Product Images

Place images in the `assets/` folder and reference them from `scripts/products.js`:

```js
image: "assets/my-new-teapot.jpg"
```

Recommended product image size: at least `1200 x 900` pixels. Landscape images work best because product cards use a `4:3` crop.

If a crop feels off, adjust `imagePosition`:

```js
imagePosition: "50% 60%"
```

The first number moves left/right. The second number moves up/down.

## Change the Logo

The header logo is loaded from:

```text
assets/logo.svg
```

Replace that file with your own logo image. A transparent PNG or SVG works best.

If you want to use a different filename, update this line in `index.html`:

```html
<img src="assets/logo.svg" alt="Chawan Studio" />
```

Logo sizing is controlled in `styles.css`:

```css
.brand img {
  height: 48px;
  max-width: 180px;
}
```

## Update Product Filters

Filter buttons are in `index.html` inside the toolbar:

```html
<button class="filter" type="button" data-filter="Kyusu">Kyusu</button>
```

To add a new category:

1. Add products with the new `category` value in `scripts/products.js`.
2. Add a matching filter button in `index.html`.
3. Make sure `data-filter` exactly matches the product category.

## Customize Text Sections

Most page copy is in `index.html`.

Common edits:

- Hero headline: search for `Japanese teapots made for quiet daily rituals.`
- Store highlights: search for `quick-notes`
- Collections: search for `collections`
- Story section: search for `story`
- Care guide: search for `care`
- Contact form: search for `hello@example.com`

## Change Contact Email

In `index.html`, update the form action:

```html
<form class="contact-form" action="mailto:hello@example.com" method="post" enctype="text/plain">
```

Replace `hello@example.com` with your business email.

## Customize Colors and Fonts

Edit the variables at the top of `styles.css`:

```css
:root {
  --ink: #1e211c;
  --paper: #f7f2e8;
  --clay: #9a4d35;
  --moss: #49624a;
}
```

The site uses:

- `Cormorant Garamond` for expressive headings.
- `Inter` for readable interface text.

Font imports are in the `<head>` of `index.html`.

## Create More Pages Later

This version uses product detail popups to keep the site easy to maintain. If you later want one page per product, use the same product data from `scripts/products.js` and create pages such as:

```text
products/tokoname-black-kyusu.html
products/bizen-earth-kyusu.html
```

Each page can reuse the product name, image, price, description, and care details from the matching product object.

## Deployment

Because this is a static site, you can deploy it to:

- GitHub Pages
- Netlify
- Vercel
- Cloudflare Pages
- Any basic web hosting service

Upload the full folder and keep the same file structure so image and script paths continue to work.
