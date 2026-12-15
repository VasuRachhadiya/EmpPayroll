# Data Flow Map

## 1. Current Architecture (Client-Side Only)

```text
[User Browser]
   │
   ├── 1. Loads static/SSR HTML + self-hosted JS/CSS/Fonts from Vercel ('self')
   │
   ├── 2. Initializes PayrollContext from SEED_EMPLOYEES (fictional @example.com data)
   │      or window.localStorage["emp_payroll_employees_v1"] (validated via isValidEmployee)
   │
   ├── 3. User Actions (Create / Edit / Delete / Search / Filter / Report)
   │      └── Stored exclusively in User's Browser localStorage (no server transmission)
   │
   └── 4. Exports (CSV Download / Browser Print Payslip)
          └── Generated locally in browser memory (Blob URL) with CSV formula sanitization
```

## 2. Personal & Compensation Data Inventory

| Data Element | Source | Storage Location | Transmitted Over Network? | Retention |
| --- | --- | --- | --- | --- |
| Full Name | Seed data / User input | Browser `localStorage` | **No** | Until user clears browser storage or clicks "Reset Demo" |
| Email Address | Seed data / User input | Browser `localStorage` | **No** | Same as above |
| Department & Designation | Seed data / User input | Browser `localStorage` | **No** | Same as above |
| Joining Date | Seed data / User input | Browser `localStorage` | **No** | Same as above |
| Basic Salary, Allowances, Deductions (INR) | Seed data / User input | Browser `localStorage` | **No** | Same as above |

## 3. Legacy Reference (`dotnet-legacy/`)

The archived `dotnet-legacy/` project (not deployed) used Entity Framework Core (`PayrollDbContext`) with local SQL Server (`(localdb)\MSSQLLocalDB`).
