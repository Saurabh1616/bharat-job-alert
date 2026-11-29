# 🇮🇳 Bharat Job Alert — Centralized Government Jobs Portal for India

[![Next.js](https://img.shields.io/badge/Next.js-16.4-black?style=flat&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3-blue?style=flat&logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?style=flat&logo=tailwind-css)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178c6?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Python](https://img.shields.io/badge/Python-3.13-3776ab?style=flat&logo=python)](https://python.org/)
[![Telegram](https://img.shields.io/badge/Telegram-@Governments__Jobs__Sarkari__Naukri-26a5e4?style=flat&logo=telegram)](https://t.me/Governments_Jobs_Sarkari_Naukri)

> **Bharat Job Alert** is a next-generation, high-accuracy Indian Government Recruitment Discovery Platform. It combines real-time Telegram channel monitoring (`@Governments_Jobs_Sarkari_Naukri` — 205k+ members) with **100% official gazette notification verification**, connecting aspirants directly to `.gov.in`, `.nic.in`, and `.res.in` application gateways without clickbait or intermediary redirects.

---

## ✨ Key Features

- ⚡ **Automated Telegram Channel Ingestion**: Continuous monitoring of [@Governments_Jobs_Sarkari_Naukri](https://t.me/s/Governments_Jobs_Sarkari_Naukri) with automated spam/promotional noise filtering.
- 🛡️ **100% Official Source Verification**: Automatic extraction and verification of original advertisement PDFs and official `.gov.in` recruitment portals (UPSC, SSC, RRB, IBPS, Defence, State PSCs).
- 🏷️ **Trust Badges**: Explicit status indicators on every job:
  - 🟢 **Officially Verified**: Confirmed against the official government advertisement PDF.
  - 🟡 **Verification In Progress**: Newly announced vacancy undergoing automated link resolution.
  - 🔴 **Closed / Expired**: Application deadline elapsed.
- 🔍 **Multi-Dimensional Instant Filtering**:
  - **By Qualification**: 10th Pass, 12th Pass, ITI, Diploma, Graduate, B.E./B.Tech, Post Graduate.
  - **By Department**: Central Govt, Railways (RRB), Banking (IBPS/SBI), Defence, State Govt / PSC, PSU / Research.
  - **By State**: All-India, Madhya Pradesh (MP), Uttar Pradesh (UP), Rajasthan, Chhattisgarh, etc.
- ⏰ **Deadlines Approaching Ticker**: Priority notices for recruitments closing in the next few days.
- 📄 **Complete Job Details (`/jobs/[id]`)**: Detailed breakdown of category-wise vacancies, age limits & relaxations, fees, selection process, and step-by-step how-to-apply guide.
- 🎫 **Admit Cards & Hall Tickets (`/admit-cards`)**: One-click authenticated access to exam call letters.
- 🏆 **Results & Answer Keys (`/results`)**: Direct merit lists and cutoff scorecards.

---

## 🏗️ Architecture

```
Telegram Channel (@Governments_Jobs_Sarkari_Naukri)
      │
      ▼
Python Collector (backend/telegram_collector.py)
      │  ├── Spam & Casino Filter
      │  ├── Entity Extraction (Title, Org, Vacancies, Salary, Dates)
      │  └── Official Link & PDF Resolver (.gov.in / .res.in)
      ▼
Sync Engine (backend/sync_portal.py)
      ├── SQLite Database (bharat_jobs.db)
      └── Static & Incremental JSON Store (src/data/jobs.json)
      │
      ▼
Next.js 16 Web App (src/app/)
      ├── Responsive Homepage & Instant Filters
      ├── Detailed Vacancy Pages (/jobs/[id])
      ├── Admit Cards & Results Portals
      └── Dynamic API Endpoints (/api/jobs, /api/sync)
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** 18+ (tested on Node v26)
- **Python** 3.10+

### Installation & Run

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Saurabh1616/bharat-job-alert.git
   cd bharat-job-alert
   ```

2. **Install frontend dependencies:**
   ```bash
   npm install
   ```

3. **Run development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Run the Telegram & Official Scraper Sync (Optional):**
   ```bash
   python backend/sync_portal.py
   ```

---

## ☁️ Deploy to Vercel

The easiest way to deploy Bharat Job Alert is with **Vercel**:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FSaurabh1616%2Fbharat-job-alert)

### 3-Step Vercel Deployment:
1. Log in to [Vercel](https://vercel.com/).
2. Click **"Add New..."** → **"Project"**.
3. Import `Saurabh1616/bharat-job-alert`, keep default build settings (`next build`), and click **"Deploy"**!

---

## ⚖️ Disclaimer

*Bharat Job Alert is an independent informational and research platform. It is not affiliated with or endorsed by any government agency or ministry. All vacancy details and advertisements are referenced from public notifications issued by authorized recruitment boards.*
