export const DEPARTMENTS = [
  "IT",
  "HR",
  "Finance",
  "Marketing",
  "Operations",
  "Sales",
] as const;

export type Department = (typeof DEPARTMENTS)[number];

export interface Employee {
  id: number;
  fullName: string;
  email: string;
  department: string;
  designation: string;
  basicSalary: number;
  allowances: number;
  deductions: number;
  joiningDate: string; // YYYY-MM-DD
}

export type EmployeeInput = Omit<Employee, "id">;

export interface DepartmentPayrollReport {
  department: string;
  employeeCount: number;
  totalBasicSalary: number;
  totalAllowances: number;
  totalDeductions: number;
  totalNetSalary: number;
  averageNetSalary: number;
  minSalary: number;
  maxSalary: number;
}

export function calculateNetSalary(
  emp: Pick<Employee, "basicSalary" | "allowances" | "deductions">
): number {
  return emp.basicSalary + emp.allowances - emp.deductions;
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(dateStr: string): string {
  if (!dateStr) return "—";
  const date = new Date(dateStr + "T00:00:00");
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function getTenureLabel(dateStr: string): string {
  if (!dateStr) return "—";
  const start = new Date(dateStr + "T00:00:00");
  if (Number.isNaN(start.getTime())) return "—";
  const now = new Date();
  let months =
    (now.getFullYear() - start.getFullYear()) * 12 +
    (now.getMonth() - start.getMonth());
  if (months < 0) return "Upcoming";
  const years = Math.floor(months / 12);
  const remMonths = months % 12;
  if (years === 0 && remMonths === 0) return "< 1 mo";
  if (years === 0) return `${remMonths} mo${remMonths > 1 ? "s" : ""}`;
  if (remMonths === 0) return `${years} yr${years > 1 ? "s" : ""}`;
  return `${years} yr${years > 1 ? "s" : ""} ${remMonths} mo`;
}

export function getInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
