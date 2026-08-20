# My Calculation - Production Financial Platform

**My Calculation** is a modern, privacy-first financial calculator web platform built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Recharts**.

Designed with **Bangladesh NBR Finance Act 2024–2025** rules, **My Calculation** provides instant client-side calculations for Salary take-home pay, Income Tax assessment, Loan Amortization, EMI prepayment modeling, Compound Savings, and SIP Wealth projections.

---

## Key Features

- 💼 **Salary Take-Home Pay Calculator:** Calculates gross-to-net salary breakdown (Basic, House Rent, Medical, Transport, PF, and Tax deductions).
- 🏛️ **Bangladesh Income Tax Engine:** Versioned NBR 2024–2025 tax slabs with exemption categories (General, Women/Seniors 65+, Disabled, Freedom Fighters) and minimum tax zones.
- 🏦 **Loan & EMI Prepayment Analyzer:** Compound interest loan amortization schedules and extra payment scenario modeling to show interest saved & term reduction.
- 📈 **Compound Savings & Investment (SIP):** Wealth projection charts with monthly contribution modeling.
- 📷 **QR Code Scanner & Document OCR:** Live camera scanner and client-side document image text parsing (100% data privacy).
- 📲 **Scannable QR Generator:** Encode & share calculation states via scannable QR codes.
- 📄 **My Calculation PDF & PNG Export:** Vector PDF invoice reports featuring an embedded, scannable QR code to reload calculation states on demand.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4, Lucide Icons
- **Charts:** Recharts
- **PDF & Images:** jsPDF, html2canvas, QRCode, Tesseract.js, Html5Qrcode
- **Testing:** Custom TS test suite (`npx tsx src/lib/calculators/__tests__/run-tests.ts`)

---

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Run Calculation Engine Tests
```bash
npx tsx src/lib/calculators/__tests__/run-tests.ts
```

### 4. Build for Production
```bash
npm run build
npm run start
```

---

## License

MIT License. Client-side, stateless financial calculation engine.
