# Meet Patel — Data Analyst Portfolio (Next.js)

A modern, interactive portfolio website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide Icons**.

## Key Features & Innovations

- **Animated Technical Skills Showcase**
  - Dual-row infinite tech marquee (pauses on hover)
  - Live SVG **Data-Flow Skill Constellation** with animated glowing pulses connecting Python → MySQL → SQL → Power BI → Tools
  - Shared-layout (`layoutId`) animated category filter tabs
  - Spotlight hover glow bento cards, shimmering Focus Index bars, and tap-to-inspect skill badges explaining how each tool is applied
- **Live ETL Data Pipeline Simulator**
  - Auto-run or step through messy raw rows transforming across `01 Raw Extract → 02 Clean & Dedupe → 03 Normalize (3NF) → 04 SQL Aggregate`
  - Animated **Data Quality Score** (`42% → 100%`) highlighting anomalies fixed at each step
- **Interactive Analytics Lab**
  - **Natural-Language → SQL Workbench**: Ask plain-English questions (e.g., *"Quarterly trend in West"*, *"Highest margin products in South"*) to generate MySQL queries, update animated bar charts, and inspect live result tables
  - **Schema Normalization Explorer (`0NF → 3NF`)**: Animated table-split transitions with `PK`/`FK`/`DUP` indicators and copyable MySQL DDL
  - **Python EDA Visualizations**: Order value histogram with KDE curve, correlation matrix heatmap, and gross margin vs volume scatter plot with hover inspection
- **`⌘K` Command Palette & "Ask Meet"**
  - Instant local search & Q&A about Meet's skills, CGPA, certifications, languages, and contact info — zero external APIs required
- **15-Second Recruiter Brief Modal**
  - Fast scannable overview with one-click email copy, `.vcf` vCard download, and print-to-PDF resume
- **Scroll-Linked Education Timeline & Dual Theme**
  - Scroll-progress timeline bar, dark/light theme switcher (no FOUC), live IST clock in Khambhat, Gujarat, and a crisp **1-page print-to-PDF resume** stylesheet

## Tech Stack

- [Next.js 15](https://nextjs.org/) (App Router)
- TypeScript
- Tailwind CSS v4
- Framer Motion
- Lucide React

## Setup Direct Email (Contact Form)

The contact form sends emails directly to your inbox via the Next.js API route `POST /api/contact` using **Nodemailer** and Gmail SMTP.

1. Copy `.env.example` to `.env.local`:
   ```bash
   copy .env.example .env.local
   ```
2. Turn on **2-Step Verification** in your Google Account.
3. Generate a 16-character **App Password** at [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords).
4. Set these variables in `.env.local` (and in your Vercel project Environment Variables when deploying):
   ```env
   GMAIL_USER=patelmeet6115@gmail.com
   GMAIL_APP_PASSWORD=your_16_char_app_password
   CONTACT_TO_EMAIL=patelmeet6115@gmail.com
   ```

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

```bash
npm run build
npm run start
```

## Notes

- All personal, academic, contact, certification, and language details strictly match Meet Patel's resume.
- Charts and records inside the **ETL Pipeline Simulator** and **Interactive Analytics Lab** are clearly labeled as illustrative sample data for demonstration purposes.
