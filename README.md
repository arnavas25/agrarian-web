# Agrarian — Zero Residue Farming & Sustainable Agriculture Web App

A modern, production-ready, client-facing web application built directly from the Figma design system for **Agrarian**.

---

## 🚀 Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router, Server & Client Components)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with custom brand tokens (Racing Green `#0F2318`, Spring Green `#0A1910`, Gold `#F5B800`, Yellow `#E0B015`, Off-White `#F7F5F0`)
- **Typography**: Google Fonts (*Bebas Neue*, *Playfair Display*, *Inter*, *Roboto*)
- **Icons**: Scalable vector graphics and Lucide React icons
- **Assets**: 110 high-fidelity vector & raster assets downloaded locally to `public/assets/`

---

## 📂 Multi-Page Application Routes

| Route | Page | Description |
|---|---|---|
| `/` | **Home** | Full interactive landing page with Hero, Solutions, Product Showcase, Impact & Metrics, Farmer Testimonials, and CTA |
| `/about` | **About Us** | Company history, Zero Residue Farming mission, Vision, Values, and Leadership |
| `/solutions` | **Our Solutions** | Integrated Bio Agriculture solutions, biological inputs, and soil health innovations |
| `/products` | **Products Catalog** | Complete products catalog with filters and product categories |
| `/products/beauver` | **Product Detail** | Deep dive for *Beauver Bio Insecticide* (Dosage, application, recommended crops, key benefits) |
| `/products/[slug]` | **Dynamic Product** | Route handler for dynamic product details |
| `/partner` | **Become a Partner** | Partnership queries, customer care contact, and inquiry form |
| `/contact` | **Contact** | Redirects to `/partner` |

---

## 🛠️ Getting Started

### Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the application in your browser.

### Production Build & Run
```bash
npm run build
npm start
```

---

## 🎨 Design System & Palette

- **Primary Colors**:
  - `Racing Green`: `#0F2318`
  - `Spring Green`: `#0A1910`
  - `Gold / Accent`: `#F5B800`
  - `Warm Yellow`: `#E0B015`
  - `Background`: `#F7F5F0` & `#F8F4ED`
- **Typography**:
  - Headings: `Bebas Neue`, `Playfair Display`
  - Body: `Inter`, `Roboto`
