# Data Retention Policy

## 1. Active Client-Side Application
- **Storage Mechanism:** Browser `window.localStorage` under key `emp_payroll_employees_v1`.
- **Retention Period:** Indefinite in the user's local browser until the user:
  1. Deletes individual employee records via the Directory UI,
  2. Clicks **Reset Demo** (overwrites `localStorage` with the 9 fictional seed records), or
  3. Clears browser storage/site data.
- **Server-Side Retention:** **0 days** (no application database or server-side user data storage exists).

## 2. Production HR Use Warning
If EmpPayroll is ever extended with a backend database for real employee payroll, statutory retention schedules under applicable Indian labour, tax (Income Tax Act), and PF/ESI laws must be defined and enforced by the deploying organization.
