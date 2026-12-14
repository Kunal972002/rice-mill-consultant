# Rice Mill Consultant Website

A complete, production-ready website for a rice mill machinery consultant. Built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**. Fully static export — no server needed.

---

## Quick Start (Once You Have Node.js Installed)

```bash
cd rice-mill-consultant
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To build for production (creates static files in `/out`):
```bash
npm run build
```

---

## 🔴 Placeholders to Fill Before Launch

> These are marked `[IN BRACKETS]` in the code. Find them all with:
> ```bash
> grep -r "\[" data/ locales/ app/ components/ --include="*.ts" --include="*.tsx" -l
> ```

### 1. Business Details — `data/business.ts`
| Field | Description |
|-------|-------------|
| `name` | Full business name |
| `consultantName` | Consultant's full name |
| `experience` | Years of experience (number only, e.g. `"25"`) |
| `location` | City, State |
| `phone` | Display phone number, e.g. `"+91 98765 43210"` |
| `phoneRaw` | Digits only for `tel:` link, e.g. `"919876543210"` |
| `whatsapp` | Digits only for WhatsApp link, e.g. `"919876543210"` |
| `email` | Email address |
| `address` | Full postal address |
| `mapsLink` | Google Maps share link |
| `workingHours` | e.g. `"Monday to Saturday, 8 AM to 7 PM"` |
| `areasServed` | Array of districts/states, e.g. `["Nagpur", "Wardha", "Maharashtra"]` |

### 2. Photos — `/public/images/`
| File | Use |
|------|-----|
| `mill-hero.jpg` | Home page hero background (wide landscape shot of a running mill) |
| `consultant.jpg` | Consultant portrait for hero card |
| `consultant-about.jpg` | Larger photo for About page |
| `gallery/photo-1.jpg` … | Gallery photos on About page |

Each product also needs a photo. Add them to `/public/images/products/` with the filenames already set in `data/products.ts`. Recommended format: **WebP or JPEG, max 800px wide, under 100 KB**.

Then uncomment the `<Image>` tags in the components (search for `<!-- Replace with actual photo -->`).

### 3. Video — `components/home/VideoSection.tsx`
Replace `[YOUTUBE_VIDEO_ID]` with the 11-character YouTube video ID.  
Example: for `https://youtu.be/dQw4w9WgXcQ`, the ID is `dQw4w9WgXcQ`.

### 4. Contact Form — `components/contact/ContactClient.tsx`
1. Sign up free at [web3forms.com](https://web3forms.com)
2. Get your Access Key
3. Replace `[WEB3FORMS_ACCESS_KEY]` with your key
4. Forms will be emailed to the address in `data/business.ts`

### 5. Domain — `app/sitemap.ts` and `app/robots.ts`
Replace `https://[YOUR-DOMAIN].com` with your actual domain.

Also update the `openGraph.url` in `app/layout.tsx`.

### 6. Structured Data — `app/layout.tsx`
Update the `url` field in the JSON-LD script.

---

## 📝 Content to Get Approved

All content marked `DRAFT` must be **reviewed and approved by the consultant** before the site goes live:

- Problem cards (`data/problems.ts`) — all "What to check first" and "Possible reasons"
- About page tips (`locales/en/index.ts` → `about.tips.items`)
- Consultant's story (`locales/*/index.ts` → `about.story`)
- Timeline milestones (`components/about/AboutClient.tsx`)
- Highlights on home page (`locales/*/index.ts` → `meetConsultant.highlight*`)

---

## 🌐 Translations

Translations live in three files:
- `locales/en/index.ts` — English
- `locales/hi/index.ts` — Hindi (**DRAFT — needs review by native Hindi speaker**)
- `locales/mr/index.ts` — Marathi (**DRAFT — needs review by native Marathi speaker**)

Machine names in `data/products.ts` have `nameHi` and `nameMr` fields.  
Problem titles in `data/problems.ts` have `titleHi` and `titleMr` fields.

---

## 🛒 Adding or Editing Products

Edit `data/products.ts`. Find the `MACHINES` or `SPARE_PARTS` array and add a new object:

```ts
{
  id: 'my-new-machine',         // unique, lowercase, no spaces
  type: 'machine',              // 'machine' or 'spare-part'
  category: 'cleaning',         // see categories in ProductsClient.tsx
  name: 'My New Machine',
  nameHi: 'मेरी नई मशीन',
  nameMr: 'माझी नवीन मशीन',
  oneLiner: 'What it does in one line.',
  oneLinerHi: '...',
  oneLinerMr: '...',
  description: 'Full description.',
  capacity: '3–5 TPH',          // optional
  keyPoints: ['Point 1', 'Point 2'],
  photo: '/images/products/my-new-machine.jpg',
},
```

---

## 📱 Mobile Bottom Navigation

On mobile, the bottom bar has four items: Home, Products, About, Contact.  
No hamburger menu. All navigation is always reachable.

---

## ♿ Accessibility

- All buttons have minimum 48px height
- All images have `alt` text
- Form fields have `<label>` elements
- Keyboard navigation supported
- Reduced-motion respected for all SVG animations
- Colour contrast meets WCAG AA

---

## 🚀 Deployment

### Option A: Netlify (Free)
1. Run `npm run build` — this creates `/out` folder
2. Drag the `/out` folder to [app.netlify.com/drop](https://app.netlify.com/drop)
3. Done. Connect your domain in Netlify settings.

### Option B: Vercel (Free)
1. Push code to GitHub
2. Connect repo at [vercel.com](https://vercel.com)
3. Set build command: `npm run build`, output: `out`

### Option C: Traditional Web Host (cPanel)
1. Run `npm run build`
2. Upload contents of `/out` to `public_html`

---

## 📂 File Structure

```
rice-mill-consultant/
├── app/                      # Next.js App Router pages
│   ├── layout.tsx            # Root layout, header, footer, SEO
│   ├── page.tsx              # Home page
│   ├── products/page.tsx     # Products page
│   ├── about/page.tsx        # About page
│   ├── contact/page.tsx      # Contact page
│   ├── globals.css           # Design tokens, animations
│   ├── sitemap.ts            # Auto-generated sitemap
│   └── robots.ts             # robots.txt
├── components/
│   ├── layout/               # Header, Footer, MobileBottomNav
│   ├── home/                 # Hero, MillDiagram, ProblemSection, etc.
│   ├── products/             # ProductsClient
│   ├── about/                # AboutClient
│   └── contact/              # ContactClient
├── data/
│   ├── business.ts           # 🔴 ALL BUSINESS DETAILS HERE
│   ├── products.ts           # 🔴 ALL PRODUCTS HERE
│   ├── millMachines.ts       # Mill diagram machine data
│   └── problems.ts           # Problem cards data (DRAFT)
├── locales/
│   ├── en/index.ts           # English text
│   ├── hi/index.ts           # Hindi text (DRAFT)
│   └── mr/index.ts           # Marathi text (DRAFT)
├── lib/
│   └── lang.tsx              # Language context & switcher
└── public/
    └── images/               # 🔴 ADD PHOTOS HERE
        ├── mill-hero.jpg
        ├── consultant.jpg
        ├── consultant-about.jpg
        ├── products/
        └── gallery/
```

---

## ⚡ Performance Notes

- Images: use WebP format, max 800px wide for most, 1920px for hero
- Fonts: loaded from Google Fonts with `display=swap`
- YouTube video: loads only when user presses Play (no auto-loading)
- Mill diagram: SVG, no heavy 3D libraries
- Animations: CSS/SVG only, paused off-screen, respects `prefers-reduced-motion`

---

## 📋 Final Checklist Before Launch

- [ ] All `[PLACEHOLDER]` values filled in `data/business.ts`
- [ ] All `[PLACEHOLDER]` and `DRAFT` content reviewed by consultant
- [ ] Real photos added to `/public/images/`
- [ ] `<Image>` tags uncommented in components
- [ ] YouTube video ID set
- [ ] Web3Forms access key set and tested
- [ ] Hindi and Marathi translations reviewed by native speakers
- [ ] Domain updated in `sitemap.ts`, `robots.ts`, and `layout.tsx`
- [ ] Site tested on Android phone (Chrome) at real mobile data speed
- [ ] All four pages tested: Home, Products, About, Contact
- [ ] Contact form tested end-to-end
- [ ] WhatsApp links tested (opens correct number)
- [ ] Call button tested on mobile

