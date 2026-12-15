"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpDown,
  BarChart3,
  Download,
  Eye,
  Pencil,
  RotateCcw,
  Search,
  Trash2,
  TrendingUp,
  UserPlus,
  Users,
  Wallet,
  X,
} from "lucide-react";
import { usePayroll } from "@/context/PayrollContext";
import {
  calculateNetSalary,
  DEPARTMENTS,
  Employee,
  formatDate,
  formatINR,
  getInitials,
  sanitizeCsvCell,
} from "@/types/payroll";
import { DepartmentBadge } from "@/components/DepartmentBadge";

type SortKey =
  | "department"
  | "name"
  | "net_desc"
  | "net_asc"
  | "joining_desc";

export default function DirectoryPage() {
  const { employees, isLoaded, deleteEmployee, resetDemoData } = usePayroll();

  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState<string>("ALL");
  const [sortBy, setSortBy] = useState<SortKey>("department");
  const [employeeToDelete, setEmployeeToDelete] = useState<Employee | null>(
    null
  );

  useEffect(() => {
    if (!employeeToDelete) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setEmployeeToDelete(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [employeeToDelete]);

  const availableDepartments = useMemo(() => {
    const set = new Set<string>(DEPARTMENTS);
    employees.forEach((e) => set.add(e.department));
    return Array.from(set);
  }, [employees]);

  const filteredEmployees = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = employees.filter((emp) => {
      const matchesDept =
        departmentFilter === "ALL" || emp.department === departmentFilter;
      const matchesQuery =
        !q ||
        emp.fullName.toLowerCase().includes(q) ||
        emp.designation.toLowerCase().includes(q) ||
        emp.email.toLowerCase().includes(q);
      return matchesDept && matchesQuery;
    });

    return [...list].sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.fullName.localeCompare(b.fullName);
        case "net_desc":
          return calculateNetSalary(b) - calculateNetSalary(a);
        case "net_asc":
          return calculateNetSalary(a) - calculateNetSalary(b);
        case "joining_desc":
          return b.joiningDate.localeCompare(a.joiningDate);
        case "department":
        default:
          return (
            a.department.localeCompare(b.department) ||
            a.fullName.localeCompare(b.fullName)
          );
      }
    });
  }, [employees, search, departmentFilter, sortBy]);

  const stats = useMemo(() => {
    const count = filteredEmployees.length;
    const totalNet = filteredEmployees.reduce(
      (sum, e) => sum + calculateNetSalary(e),
      0
    );
    const avgNet = count > 0 ? totalNet / count : 0;
    const maxNet =
      count > 0
        ? Math.max(...filteredEmployees.map((e) => calculateNetSalary(e)))
        : 0;
    return { count, totalNet, avgNet, maxNet };
  }, [filteredEmployees]);

  const handleExportCSV = () => {
    const headers = [
      "ID",
      "Full Name",
      "Email",
      "Department",
      "Designation",
      "Joining Date",
      "Basic Salary (INR)",
      "Allowances (INR)",
      "Deductions (INR)",
      "Net Salary (INR)",
    ];
    const rows = filteredEmployees.map((e, idx) => [
      idx + 1,
      sanitizeCsvCell(e.fullName),
      sanitizeCsvCell(e.email),
      sanitizeCsvCell(e.department),
      sanitizeCsvCell(e.designation),
      sanitizeCsvCell(e.joiningDate),
      e.basicSalary.toFixed(2),
      e.allowances.toFixed(2),
      e.deductions.toFixed(2),
      calculateNetSalary(e).toFixed(2),
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `emppayroll-directory-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Employee Directory
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage team compensation, monthly payroll runs, and employee
            profiles.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleExportCSV}
            disabled={filteredEmployees.length === 0}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 disabled:opacity-50 transition-colors cursor-pointer"
          >
            <Download className="h-4 w-4 text-slate-500" />
            Export CSV
          </button>
          <button
            type="button"
            onClick={resetDemoData}
            title="Restore the 9 default sample employees"
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <RotateCcw className="h-4 w-4 text-slate-500" />
            Reset Demo
          </button>
          <Link
            href="/reports"
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-sm font-medium text-indigo-700 bg-indigo-50 hover:bg-indigo-100 transition-colors"
          >
            <BarChart3 className="h-4 w-4" />
            Department Report
          </Link>
          <Link
            href="/onboard"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm shadow-indigo-500/20 transition-all"
          >
            <UserPlus className="h-4 w-4" />
            Onboard Employee
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Total Employees
            </span>
            <span className="h-9 w-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Users className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-3 text-2xl font-bold text-slate-900 tabular-nums">
            {isLoaded ? stats.count : "—"}
          </div>
          <p className="text-xs text-slate-500 mt-1">
            {departmentFilter === "ALL"
              ? "Across all departments"
              : `Filtered by ${departmentFilter}`}
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Total Net Payroll
            </span>
            <span className="h-9 w-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Wallet className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-3 text-2xl font-bold font-mono text-slate-900 tabular-nums">
            {isLoaded ? formatINR(stats.totalNet) : "—"}
          </div>
          <p className="text-xs text-slate-500 mt-1">Monthly net disbursement</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Average Net Salary
            </span>
            <span className="h-9 w-9 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center">
              <TrendingUp className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-3 text-2xl font-bold font-mono text-slate-900 tabular-nums">
            {isLoaded ? formatINR(stats.avgNet) : "—"}
          </div>
          <p className="text-xs text-slate-500 mt-1">Per employee / month</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Highest Net Pay
            </span>
            <span className="h-9 w-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <BarChart3 className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-3 text-2xl font-bold font-mono text-slate-900 tabular-nums">
            {isLoaded ? formatINR(stats.maxNet) : "—"}
          </div>
          <p className="text-xs text-slate-500 mt-1">Top compensation tier</p>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-sm space-y-3">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by employee name, email, or designation..."
              className="w-full pl-10 pr-9 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <ArrowUpDown className="h-4 w-4 text-slate-400 shrink-0" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              className="px-3 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
              aria-label="Sort employees"
            >
              <option value="department">Sort: Department</option>
              <option value="name">Sort: Name (A–Z)</option>
              <option value="net_desc">Sort: Net Salary (High → Low)</option>
              <option value="net_asc">Sort: Net Salary (Low → High)</option>
              <option value="joining_desc">Sort: Newest Joiners</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <button
            type="button"
            onClick={() => setDepartmentFilter("ALL")}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
              departmentFilter === "ALL"
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            All ({employees.length})
          </button>
          {availableDepartments.map((dept) => {
            const count = employees.filter((e) => e.department === dept).length;
            if (count === 0) return null;
            const active = departmentFilter === dept;
            return (
              <button
                key={dept}
                type="button"
                onClick={() => setDepartmentFilter(dept)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {dept} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Employee Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between bg-slate-50/60">
          <span className="text-sm font-semibold text-slate-800">
            Employee List{" "}
            <span className="text-slate-400 font-normal">
              ({filteredEmployees.length} records)
            </span>
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <th className="py-3 px-4 w-12 text-center">#</th>
                <th className="py-3 px-4">Employee</th>
                <th className="py-3 px-4">Department</th>
                <th className="py-3 px-4">Designation</th>
                <th className="py-3 px-4 text-right">Basic</th>
                <th className="py-3 px-4 text-right">Allowances</th>
                <th className="py-3 px-4 text-right">Deductions</th>
                <th className="py-3 px-4 text-right">Net Salary</th>
                <th className="py-3 px-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredEmployees.length > 0 ? (
                filteredEmployees.map((emp, index) => {
                  const net = calculateNetSalary(emp);
                  return (
                    <tr
                      key={emp.id}
                      className="hover:bg-slate-50/90 transition-colors group"
                    >
                      <td className="py-3.5 px-4 text-center text-xs font-semibold text-slate-400 tabular-nums">
                        {index + 1}
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <div className="h-9 w-9 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 text-white text-xs font-bold flex items-center justify-center shrink-0">
                            {getInitials(emp.fullName)}
                          </div>
                          <div className="min-w-0">
                            <Link
                              href={`/employees/${emp.id}`}
                              className="font-semibold text-slate-900 hover:text-indigo-600 transition-colors block truncate"
                            >
                              {emp.fullName}
                            </Link>
                            <div className="text-xs text-slate-500 truncate">
                              {emp.email}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <DepartmentBadge department={emp.department} />
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="text-slate-800 font-medium">
                          {emp.designation}
                        </div>
                        <div className="text-xs text-slate-400">
                          Joined {formatDate(emp.joiningDate)}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono text-slate-700 tabular-nums whitespace-nowrap">
                        {formatINR(emp.basicSalary)}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono text-emerald-600 tabular-nums whitespace-nowrap">
                        +{formatINR(emp.allowances)}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono text-rose-600 tabular-nums whitespace-nowrap">
                        −{formatINR(emp.deductions)}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono font-bold text-slate-900 tabular-nums whitespace-nowrap">
                        {formatINR(net)}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <div className="flex items-center justify-center gap-1.5">
                          <Link
                            href={`/employees/${emp.id}`}
                            title="View Profile & Payslip"
                            className="p-2 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                          >
                            <Eye className="h-4 w-4" />
                          </Link>
                          <Link
                            href={`/employees/${emp.id}/edit`}
                            title="Edit Employee"
                            className="p-2 rounded-lg text-slate-500 hover:text-amber-600 hover:bg-amber-50 transition-colors"
                          >
                            <Pencil className="h-4 w-4" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => setEmployeeToDelete(emp)}
                            title="Delete Employee"
                            className="p-2 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td
                    colSpan={9}
                    className="py-12 text-center text-slate-500 text-sm"
                  >
                    No employees match your current search or filter criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {employeeToDelete && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-200 space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                <Trash2 className="h-5 w-5" />
              </div>
              <div>
                <h3
                  id="delete-modal-title"
                  className="text-base font-bold text-slate-900"
                >
                  Remove Employee
                </h3>
                <p className="text-xs text-slate-500">
                  This action removes the record from payroll.
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-600">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-slate-900">
                {employeeToDelete.fullName}
              </span>{" "}
              ({employeeToDelete.designation})?
            </p>
            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setEmployeeToDelete(null)}
                className="px-4 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  deleteEmployee(employeeToDelete.id);
                  setEmployeeToDelete(null);
                }}
                className="px-4 py-2 rounded-xl text-sm font-semibold text-white bg-rose-600 hover:bg-rose-700 transition-colors cursor-pointer"
              >
                Delete Employee
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
