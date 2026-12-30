# Magnevents — Production Monorepo

Production codebase for [magnevents.in](https://www.magnevents.in/), a live artist booking platform for weddings, corporate events, and private parties across India.

## Repository Structure

| Directory | Description |
| --- | --- |
| `booking-platform-aws/` | Customer-facing **Next.js 14** web app (SSR, SEO city/category pages, booking flows) |
| `artist-portal-aws/` | Artist onboarding and profile management portal |
| `admin-portal-aws/` | Internal admin dashboard for artists, bookings, and email logs |
| `database/` | Database schema, migrations, and helpers |
| `data/` | Static data and SEO configuration assets |
| `scripts/` | Utility, maintenance, and monitoring scripts |
| `.github/` | CI/CD workflows (GitHub Actions) |

## Local Development

```bash
# Customer-facing booking platform
cd booking-platform-aws
npm install
npm run dev
```

To build for production:

```bash
cd booking-platform-aws
npm run build
npm run start
```

## Production Architecture

- **Hosting:** AWS EC2 (`ap-south-1`), served behind **Nginx** and managed by **PM2** (`booking-platform`)
- **CDN & Media:** **Amazon CloudFront** + **Amazon S3** (`magnevents-media-in-051383283274`)
- **Analytics & Conversion Tracking:** Google Tag Manager (`GTM-KRH84LZ5`), GA4 (`G-VBP8HRFLFG`, `G-F1VERBXK87`), and Google Ads (`AW-16657289873`) loaded via `strategy="lazyOnload"` in `booking-platform-aws/app/layout.jsx`

## Deployment Notes

- After deploying a new build to EC2, restart the PM2 process:
  ```bash
  export PM2_HOME=/root/.pm2
  pm2 restart booking-platform --update-env
  ```
- Invalidate CloudFront (`/*`) when deploying UI or static asset updates so visitors immediately receive the latest version.
- Do **not** remove or block the Google Tag Manager / Analytics / Ads tags, as they are required for form-fill conversion tracking and remarketing.
