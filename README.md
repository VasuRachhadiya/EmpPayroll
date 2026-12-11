# EmpPayroll — Employee Payroll & Compensation Suite

A modern, responsive **Employee Payroll Management System** built with **Next.js 15**, **React 19**, **TypeScript**, and **Tailwind CSS**, deployed live on Vercel.

**Live Demo:** [https://emppayroll.vercel.app](https://emppayroll.vercel.app)

---

## Features

- **Employee Directory & KPI Dashboard (`/`)**
  - Live summary KPIs: Total Employees, Total Net Payroll (`₹`), Average Net Salary, and Highest Net Pay.
  - Instant search by name, email, or designation, department filter pills with counts, and multi-column sorting.
  - Export filtered employee records to **CSV**, or reset to the 9 seeded sample employees anytime.
  - Custom confirmation modal for removing records.
- **Employee Onboarding & Editing (`/onboard`, `/employees/[id]/edit`)**
  - Validated form for personal details, department (`IT`, `HR`, `Finance`, `Marketing`, `Operations`, `Sales`), designation, joining date, and monthly salary components.
  - **Live Salary Preview** sidebar that calculates Gross Earnings, Deductions, Net Monthly Pay, Annualized CTC, and a visual compensation bar in real time.
- **Employee Profile & Printable Payslip (`/employees/[id]`)**
  - Complete profile with tenure calculation, compensation composition bar, and a print-ready monthly salary statement (`Print Payslip`).
- **Department Payroll Analysis (`/reports`)**
  - Grand summary KPIs, department cost-share bar chart, full department breakdown table (Headcount, Total Basic, Allowances, Deductions, Net Payroll, Average, Min, Max) with totals footer, and CSV export.
- **Persistent State**
  - Changes persist automatically in browser `localStorage` across page reloads.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **UI & Styling:** React 19, Tailwind CSS v4, Lucide React
- **Language:** TypeScript
- **Hosting:** Vercel (auto-deployed from `main`)
- **Legacy Reference:** Original ASP.NET Core 5.0 MVC source preserved in `dotnet-legacy/`

---

## Project Structure

```text
EmpPayroll/
├── src/
│   ├── app/
│   │   ├── page.tsx                 # Employee Directory & KPI Dashboard
│   │   ├── onboard/page.tsx         # Onboard New Employee
│   │   ├── reports/page.tsx         # Department Payroll Analysis
│   │   ├── employees/[id]/
│   │   │   ├── page.tsx             # Employee Profile & Printable Payslip
│   │   │   └── edit/page.tsx        # Edit Employee Profile
│   │   ├── layout.tsx               # Root layout, fonts & PayrollProvider
│   │   └── globals.css              # Tailwind CSS & print styles
│   ├── components/
│   │   ├── Navbar.tsx               # Sticky navigation bar
│   │   ├── EmployeeForm.tsx         # Shared form + Live Salary Preview
│   │   └── DepartmentBadge.tsx      # Color-coded department pills
│   ├── context/PayrollContext.tsx   # State management & localStorage sync
│   ├── data/seedEmployees.ts        # 9 default seeded employees
│   └── types/payroll.ts             # TypeScript types & INR/date helpers
├── dotnet-legacy/                   # Original .NET 5.0 MVC project files
├── package.json
└── tsconfig.json
```

---

## Getting Started Locally

```bash
# 1. Clone the repository
git clone https://github.com/VasuRachhadiya/EmpPayroll.git
cd EmpPayroll

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

---

## Deployment

This repository is linked to Vercel (`emppayroll`). Every push to the `main` branch automatically triggers a new production deployment at [https://emppayroll.vercel.app](https://emppayroll.vercel.app).
