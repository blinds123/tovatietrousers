# TikTok Landing Page Template

## Quick Start

1. Add your product images to `images/product/`
2. (Optional) Add customer photos to `images/testimonials/`
3. Copy this folder and rename it to your product name
4. Open Claude Code in that folder
5. Say the prompt below

---

## The Prompt

```
deploy landing page for "[PRODUCT NAME]"

competition url: [URL of similar product to research]
site name: [yourproductname] (no spaces, lowercase - becomes yourproductname.netlify.app)
```

Example:
```
deploy landing page for "Gaia Dress"

competition url: https://fenityfashion.com/products/gaia-dress
site name: gaiadress
```

---

## What You Need

### Required
- **Product images** in `images/product/` (at least 1, recommend 3-5)
  - Accepts: .jpeg, .jpg, .png, .webp
  - Will be renamed to product-01.jpeg, product-02.jpeg, etc.

### Optional
- **Customer photos** in `images/testimonials/`
  - Real customer photos for social proof
  - Will be displayed full-size (not cropped circles)

---

## Configuration Options

The skill will ask you about these. Defaults shown:

| Setting | Default | Description |
|---------|---------|-------------|
| PRICE_PRIMARY | $59 | Main "Buy Now" price |
| PRICE_ORIGINAL | $129 | Strikethrough price |
| PRICE_SECONDARY | $19 | Pre-order/reserve price |
| PRICE_BUMP | $10 | Order bump add-on price |
| HAS_SIZES | true | Show size selector |
| SIZE_LIST | XXS,XS,S,M,L,XL,XXL | Available sizes |
| SOLD_OUT_SIZES | XS,XXL | Sizes marked sold out |
| FOMO_SIZE | XL | Size that sells out after 15 seconds |
| HERO_BADGE | "Trending Now" | Badge text on hero |

---

## What Gets Built

```
your-folder/
├── index.html              <- Your landing page
├── _headers                <- Security headers
├── netlify.toml            <- Netlify config
├── sw.js                   <- Service worker
├── netlify/functions/      <- Serverless checkout
├── images/
│   ├── product/            <- Your images (renamed)
│   ├── testimonials/       <- Customer photos
│   ├── worn-by-favorites/  <- Influencer headshots (auto-generated)
│   └── order-bump/         <- Bump product image (auto-generated)
└── state/                  <- Agent outputs (for debugging)
```

---

## Features Included

- Competitor research & copy generation
- 30+ authentic testimonials (TikTok/Instagram/Facebook voice)
- "Worn by Your Favorites" influencer section
- Product-derived color palette
- Custom SVG icons matching product aesthetic
- FOMO elements (sold out sizes, timed scarcity)
- Gen Z native order bump popup
- SimpleSwap crypto checkout integration
- Mobile-first responsive design
- Automated Playwright testing
- Auto-fix for any issues

---

## Prerequisites

Make sure you have installed:
```bash
npm install -g playwright
npm install -g netlify-cli
gh auth login  # GitHub CLI
```

---

## After Deployment

You'll get:
- Live site: `https://[sitename].netlify.app`
- GitHub repo: `https://github.com/[you]/[sitename]`
- Deployment report: `DEPLOYMENT-REPORT.md`

---

## Tips

1. **Better images = better results** - Use high-quality product photos
2. **Competition URL matters** - Pick a similar successful product to research
3. **Testimonial photos help** - Real customer photos add credibility
4. **Site name is permanent** - Choose carefully (becomes your URL)
