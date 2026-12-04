# MUKTI GOLD PVT LTD — Customer Receivables Dashboard

An interactive customer receivables and credit-aging dashboard built with HTML5, Tailwind CSS, and vanilla JavaScript. Designed for tracking gold weight (grams), diamond/stone amounts (Lakhs & Crores), and Pre-Settlement (PBS) balances across zones, divisions, and account incharges.

**Live Demo:** [https://859192.github.io/mukti-gold-dashboard/](https://859192.github.io/mukti-gold-dashboard/)

---

## Features

- **Executive Summary Cards:** Front-facing `OVERALL RECEIVABLE` (`TOTAL`) and `OVERDUE RECEIVABLES` (`RED + ORANGE`) cards with collapsible **Division Details** (`GD`, `RG`, `AB`, `D1`, `L1`).
- **Top-Pinned Ledger Totals:** Live aggregated totals pinned directly above the color-coded aging columns (`Within Credit Date`, `Due Payment`, `Credit Day + 10 Grace Day`, `Critical Overdue`, `TOTAL`, and `PBS AMT`).
- **Multi-Dimensional Filtering:** Filter by Zone (`West`, `North`, `South`, `East`, `Central`), Division, Party Search, Role Switcher, and Bahubali Incharge teams (`Payment`, `Sales`, and `Zone` Incharges).
- **Inline & Modal Drill-Downs:** Expand division matrices directly within table rows or open the detailed Party Ledger modal with Division-wise and Order Date-wise multi-select filters.
- **Live Data Import & CSV Exports:** Upload local CSV exports or sync directly from a published Google Sheet CSV URL, and export filtered views (`Export Sheet`, `Rojmal`, and `PBS`).

---

## Folder & File Structure

```text
mukti-gold-dashboard/
├── index.html          # Main dashboard UI, modals, and footer layout
├── css/
│   └── styles.css      # Custom scrollbars, Excel-style grid borders, and status colors
├── js/
│   ├── data.js         # Division definitions, status configs, and party ledger records
│   └── app.js          # Filtering engine, summary cards, modal logic, and CSV import/export
└── README.md           # Project documentation and setup guide
