# Capitalist Johns — Frontend

**Design. Fund. Scale.**

The official frontend for [Capitalist Johns](https://capitalistjohns.com) — a strategic advisory platform helping startups, SMEs, and mission-driven organizations across Sub-Saharan Africa design impactful business models, raise capital, and scale with purpose.

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org) (App Router)
- **Language:** TypeScript
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com)
- **Icons:** [Lucide React](https://lucide.dev) & [React Icons](https://react-icons.github.io/react-icons)
- **Fonts:** Geist, Besley, Inter, DM Sans, Alegreya Sans (via `next/font`)
- **Images:** Cloudinary, Unsplash (configured as remote patterns)

## Project Structure

```
capitalist-johns-fe/
├── app/                    # Next.js App Router pages
│   ├── page.tsx            # Home page
│   ├── about/              # About page
│   ├── services/           # Services page
│   ├── biz-wizard/         # Biz Wizard product page
│   ├── case-studies/       # Case Studies page
│   ├── resources/          # Resources / blog page
│   ├── contact/            # Contact page
│   ├── faq/                # FAQ page
│   └── layout.tsx          # Root layout with metadata & fonts
├── components/             # Reusable UI components
│   ├── Navigation.tsx
│   ├── HeroSection.tsx
│   ├── Footer.tsx
│   └── ...                 # Other shared components
└── public/                 # Static assets
```

## Pages

| Route | Description |
|---|---|
| `/` | Landing page — Hero, Trust section, Stats, Pricing, Testimonials |
| `/about` | Company overview |
| `/services` | Full service catalogue & engagement process |
| `/biz-wizard` | Biz Wizard platform modules & pricing tiers |
| `/case-studies` | Client success stories |
| `/resources` | Articles and learning resources |
| `/contact` | Contact form |
| `/faq` | Frequently asked questions |

## Installation

### Prerequisites

- **Node.js** v18 or higher
- **npm** (comes with Node.js) — or an equivalent package manager (yarn, pnpm, bun)

### Steps

1. **Clone the repository**

   ```bash
   git clone https://github.com/ChawerKamanga/capitalist-johns-fe.git
   cd capitalist-johns-fe
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

4. **Open in your browser**

   Navigate to [http://localhost:3000](http://localhost:3000).

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build locally |
| `npm run lint` | Run ESLint |

## Deployment

This project is optimized for deployment on [Vercel](https://vercel.com). Connect your GitHub repository and Vercel will automatically build and deploy on every push to `master`.

For other platforms, run `npm run build` and serve the generated `.next` output.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Vercel Deployment Guide](https://nextjs.org/docs/app/building-your-application/deploying)
