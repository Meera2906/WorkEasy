# WorkEasy 🛠️

WorkEasy is an open, cooperative-first on-demand skilled labor platform designed to connect verified service professionals with customers with **0% worker commission**, upfront fixed fare computation, and quality assurance.

## 🌐 Live Demo
**[https://work-easy-red.vercel.app](https://work-easy-red.vercel.app)**

> **Note:** This repository contains the **frontend interactive prototype** (React + TypeScript + Vite + Tailwind CSS + Framer Motion + React Router + React Context API + `localStorage`). Authentication, dispatch, masked calling, live route tracking, and escrow settlement are simulated client-side with mock data; backend API integration is maintained separately.

## ✨ Key Features
- **Themed Landing Page**: Entry screen showcasing WorkEasy's cooperative model, trust guarantees, and quick role entry (**Customer**, **Worker**, **Co-op HQ**).
- **Upfront Fixed Pricing**: Transparent fare calculation based on skill tier, distance transit allowance (`₹15/km`), optional material procurement, and a flat **3% customer platform/escrow fee** (**0% worker commission**).
- **Skill-Tier Classification & Matching**: Services and custom tasks are classified into **Tier 1 / 2 / 3** using category mapping and keyword rules; solo bookings match the **nearest eligible worker** meeting the skill and minimum tier requirement.
- **Bulk Workforce Dispatch**:
  - **Option 1: Licensed Contractor Squad** — Certified crew lead with on-site supervision and commercial equipment.
  - **Option 2: Cooperative Skill Pooling** — Aggregates multiple independent certified workers sorted by trade match and proximity under a unified start PIN.
- **Doorstep Start PIN & Geo-Fence Verification**: 4-digit arrival OTP checked against simulated `100m` doorstep proximity, plus camera capture with burned-in GPS/timestamp/hash watermark.
- **Tyre Puncture & Roadside Assistance**: Dedicated express dispatch flow for 2-wheelers and 4-wheelers.
- **2 to 4 Days Quality Guarantee**: Three resolution paths (free same-partner revisit, subsidized replacement partner, or escrow settlement & close).
- **Skill Apprenticeship & Mentorship**: Lower-tier workers shadow master craftsmen, log hours, and graduate to higher tiers.
- **Tipping, Ratings & Itemized Invoice**: 100%-to-worker optional tipping, post-job rating/feedback, and itemized invoice modal.
- **Multilingual UI**: Supports English (`EN`), Tamil (`தமிழ்`), and Hindi (`हिंदी`).

## 🧰 Tech Stack
- **React 18** & **TypeScript**
- **Vite 6**
- **Tailwind CSS 3**
- **React Router v7**
- **Framer Motion** & **Lucide React**
- **React Context API** + **`localStorage`** persistence

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- npm

### Installation
```bash
npm install
```

### Run Locally
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

## 📦 Deployment
Configured for zero-config deployment on [Vercel](https://vercel.com) via `vercel.json` (Vite framework, `dist` output, and SPA rewrites).

- **Live URL:** [https://work-easy-red.vercel.app](https://work-easy-red.vercel.app)
