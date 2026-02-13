# DevPulse — Developer Analytics Dashboard

> Track commits, code quality, team productivity, and more with real-time GitHub integration.

![DevPulse](https://img.shields.io/badge/DevPulse-v2.14.0-39ff14?style=flat-square&labelColor=0a0a0f)
![React](https://img.shields.io/badge/React-19-61dafb?style=flat-square&labelColor=0a0a0f)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178c6?style=flat-square&labelColor=0a0a0f)

## ✨ Features

- **Landing Page** — Dark theme with neon green accents, monospace headings, developer-focused aesthetic
- **Interactive Dashboard Demo** — Fully functional analytics with Recharts
  - Commit frequency (bar chart)
  - Language breakdown (donut chart)
  - Productivity score (area chart with gradient)
  - Daily productivity pattern (line chart)
  - Code quality metrics (progress bars)
  - Team leaderboard
  - Contribution heatmap (GitHub-style)
  - Real-time activity feed
- **Sections** — Hero, Features, Dashboard Preview, Integrations, Pricing (3 tiers), Footer
- **Responsive** — Fully mobile-friendly
- **Polish** — Smooth animations, hover tooltips, glow effects, backdrop blur

## 🛠 Tech Stack

- **Vite** + **React 19** + **TypeScript**
- **Tailwind CSS v4** (dark theme)
- **Recharts** (charts & visualizations)
- **Lucide React** (icons)
- **React Router** (SPA routing)

## 🚀 Getting Started

```bash
npm install
npm run dev       # Dev server at http://localhost:5173
npm run build     # Build to dist/
npm run preview   # Preview production build
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── Features.tsx
│   ├── DashboardPreview.tsx
│   ├── Integrations.tsx
│   ├── Pricing.tsx
│   └── Footer.tsx
├── pages/
│   └── Dashboard.tsx        # Full interactive dashboard demo
├── data/
│   └── mockData.ts          # Realistic mock data
├── App.tsx                  # Landing page
├── main.tsx                 # Router setup
└── index.css                # Tailwind + custom utilities
```

## 📊 Dashboard Charts

| Chart | Type | Data |
|-------|------|------|
| Commit Frequency | Bar Chart | 12-week history with commits + PRs |
| Languages | Donut Chart | TypeScript, Python, Go, Rust, JS |
| Productivity Score | Radial Gauge | 94.2 / 100 |
| Weekly Trend | Area Chart | Score + lines added over 8 weeks |
| Daily Pattern | Line Chart | Your score vs team average |
| Contribution Heatmap | Grid | 52 weeks × 7 days |
| Code Quality | Progress Bars | 6 metrics with trends |
| Team Leaderboard | List | 5 members with streaks + scores |

## License

MIT
