# Magnevents — Production Monorepo

Production codebase for [magnevents.in](https://www.magnevents.in/), a live artist booking platform for weddings, corporate events, and private parties across India.

## Architecture Overview

```mermaid
flowchart LR
    User["Users / Googlebot"] --> CF["Amazon CloudFront\n(E2PCEY790W6EEG)"]
    CF --> Nginx["Nginx Reverse Proxy\n(Ubuntu / HTTPS)"]
    Nginx --> PM2["PM2 (root)\nbooking-platform (Next.js 14)"]
    PM2 --> DB["Database\n(database/)"]
    CF --> S3["Amazon S3\nmagnevents-media-in-051383283274"]
    GHA["GitHub Actions\n(.github/)"] --> EC2["AWS EC2 (ap-south-1)\ni-05a16ae9c6f5118ea"]
    EC2 --> PM2
    GHA --> CF
```

### Request Flow
1. **Edge & Caching:** Incoming traffic hits **Amazon CloudFront (`E2PCEY790W6EEG`)**, which serves cached static assets (`/_next/static/*`, images, media) and forwards dynamic/SSR requests to the EC2 origin.
2. **Reverse Proxy:** **Nginx** on EC2 terminates origin connections, handles security headers/gzip, and proxies traffic to the Next.js server managed by **PM2**.
3. **Application Layer:**
   - **Customer Platform (`booking-platform-aws/`):** Next.js 14 App Router SSR/SSG powering the homepage, city/category SEO landing pages, artist directories, and booking forms.
   - **Artist Portal (`artist-portal-aws/`):** Onboarding and artist profile management.
   - **Admin Portal (`admin-portal-aws/`):** Internal operations dashboard for artists, bookings, and email logs.
4. **Storage & Media:** Production media and deployment tarballs are stored in **Amazon S3 (`magnevents-media-in-051383283274`)**.
5. **Data Layer:** Schema, migrations, and database utilities live in `database/`, with static/SEO configuration datasets in `data/`.

## Applications

### 1. Customer Booking Platform (`booking-platform-aws/`)
- **Purpose:** Public-facing live artist booking website ([magnevents.in](https://www.magnevents.in/)).
- **Tech Stack:** Next.js 14 (App Router, SSR/SSG), React, CSS Modules / custom design tokens, `next/image` (WebP/AVIF).
- **Key Features:**
  - Homepage with optimized WebP hero/spotlight carousel and lazy-loaded video modals (`HeroSection.jsx`, `VideoModal.jsx`).
  - AI-powered artist search (`/ai-search`).
  - Dynamic city & category SEO landing pages (`/city/[city_slug]`, `/artists/[slug]/[city]`, `/services`, `/weddings`).
  - Artist profile pages, booking inquiry forms, and WhatsApp/call coordinator CTAs.
  - Automated SEO registry & sitemap generation (`lib/seo/seoCategoriesRegistry.js`, `lib/seo/sitemapBuilder.js`) and home cache management (`app/utils/homeCacheManager.js`).

### 2. Admin Portal (`admin-portal-aws/`)
- **Purpose:** Internal operations dashboard for managing artists, bookings, requests, forms, pricing, and SEO content.
- **Tech Stack:** Next.js (App Router, TypeScript), Tailwind CSS, shadcn/ui, DynamoDB `/api/db` client (`database/connection/db-client.ts`).
- **Key Features:**
  - Artist management & verification (`CreateArtistModal.tsx`, `PortalArtistVerificationView.tsx`).
  - Booking & team/artist request workflows, manual bookings, and custom email logs.
  - Dynamic form builder, pricing tiers, categories, sliders, and Diwali/campaign offers.
  - SEO blog generator, CloudWatch/health monitoring, and analytics dashboards.

### 3. Artist Portal (`artist-portal-aws/`)
- **Purpose:** Self-serve onboarding and profile management portal for artists.
- **Key Features:** Artist registration, portfolio/media uploads, and profile updates.

## Repository Structure

| Directory | Description |
| --- | --- |
| `booking-platform-aws/` | Customer-facing **Next.js 14** web app (SSR, SEO city/category pages, booking flows) |
| `artist-portal-aws/` | Artist onboarding and profile management portal |
| `admin-portal-aws/` | Internal admin dashboard for artists, bookings, and email logs |
| `database/` | Database schema, migrations, and DynamoDB `/api/db` client (`database/connection/db-client.ts`) |
| `data/` | Static data and SEO configuration assets |
| `scripts/` | Utility, maintenance, and monitoring scripts |
| `.github/` | CI/CD workflows (GitHub Actions) |

## Analytics & Conversion Tracking

All tracking tags are loaded with `strategy="lazyOnload"` in `booking-platform-aws/app/layout.jsx` to protect page speed while keeping Google Ads attribution intact:

- **Google Tag Manager:** `GTM-KRH84LZ5`
- **Google Analytics 4:** `G-VBP8HRFLFG`, `G-F1VERBXK87`
- **Google Ads:** `AW-16657289873` (form-fill conversion tracking & remarketing)

> **Important:** Do **not** remove or block these tags during performance optimizations.

## Local Development

### 1. Customer Booking Platform (`booking-platform-aws`)
```bash
cd booking-platform-aws
npm install
npm run dev
```

### 2. Admin Portal (`admin-portal-aws`)
```bash
cd admin-portal-aws
npm install
npm run dev
```

### 3. Artist Portal (`artist-portal-aws`)
```bash
cd artist-portal-aws
npm install
npm run dev
```

To build and run any app in production mode locally:

```bash
npm run build
npm run start
```

## Infrastructure & Deployment

| Component | Value / Location |
| --- | --- |
| AWS Region | `ap-south-1` (Mumbai) |
| EC2 Instance | `i-05a16ae9c6f5118ea` |
| App Directory (EC2) | `/home/ubuntu/final_production/booking-platform-aws` |
| PM2 Process | `booking-platform` (runs under `PM2_HOME=/root/.pm2`) |
| CloudFront Distribution | `E2PCEY790W6EEG` |
| S3 Bucket | `s3://magnevents-media-in-051383283274/` |

### Post-Deploy Steps
1. Restart PM2 on EC2:
   ```bash
   export PM2_HOME=/root/.pm2
   pm2 restart booking-platform --update-env
   ```
2. Invalidate CloudFront cache (`/*`) so UI and static asset changes go live immediately for all users.
