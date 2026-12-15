"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  Download,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import { usePayroll } from "@/context/PayrollContext";
import {
  calculateNetSalary,
  DepartmentPayrollReport,
  formatINR,
  sanitizeCsvCell,
} from "@/types/payroll";
import { DepartmentBadge } from "@/components/DepartmentBadge";

export default function DepartmentReportPage() {
  const { employees, isLoaded } = usePayroll();

  const report = useMemo<DepartmentPayrollReport[]>(() => {
    const groups = new Map<string, typeof employees>();
    for (const emp of employees) {
      const list = groups.get(emp.department) ?? [];
      list.push(emp);
      groups.set(emp.department, list);
    }

    return Array.from(groups.entries())
      .map(([department, list]) => {
        const netSalaries = list.map((e) => calculateNetSalary(e));
        const totalBasicSalary = list.reduce((s, e) => s + e.basicSalary, 0);
        const totalAllowances = list.reduce((s, e) => s + e.allowances, 0);
        const totalDeductions = list.reduce((s, e) => s + e.deductions, 0);
        const totalNetSalary = netSalaries.reduce((s, n) => s + n, 0);
        const employeeCount = list.length;

        return {
          department,
          employeeCount,
          totalBasicSalary,
          totalAllowances,
          totalDeductions,
          totalNetSalary,
          averageNetSalary: employeeCount > 0 ? totalNetSalary / employeeCount : 0,
          minSalary: Math.min(...netSalaries),
          maxSalary: Math.max(...netSalaries),
        };
      })
      .sort((a, b) => b.totalNetSalary - a.totalNetSalary);
  }, [employees]);

  const grandTotals = useMemo(() => {
    const count = employees.length;
    const totalBasic = report.reduce((s, r) => s + r.totalBasicSalary, 0);
    const totalAllowances = report.reduce((s, r) => s + r.totalAllowances, 0);
    const totalDeductions = report.reduce((s, r) => s + r.totalDeductions, 0);
    const totalNet = report.reduce((s, r) => s + r.totalNetSalary, 0);
    const avgNet = count > 0 ? totalNet / count : 0;
    const minSalary =
      report.length > 0 ? Math.min(...report.map((r) => r.minSalary)) : 0;
    const maxSalary =
      report.length > 0 ? Math.max(...report.map((r) => r.maxSalary)) : 0;
    return {
      count,
      totalBasic,
      totalAllowances,
      totalDeductions,
      totalNet,
      avgNet,
      minSalary,
      maxSalary,
    };
  }, [employees.length, report]);

  const handleExportReportCSV = () => {
    const headers = [
      "Department",
      "Headcount",
      "Total Basic (INR)",
      "Total Allowances (INR)",
      "Total Deductions (INR)",
      "Total Net Payroll (INR)",
      "Average Net Salary (INR)",
      "Min Net Salary (INR)",
      "Max Net Salary (INR)",
    ];
    const rows = report.map((r) => [
      sanitizeCsvCell(r.department),
      r.employeeCount,
      r.totalBasicSalary.toFixed(2),
      r.totalAllowances.toFixed(2),
      r.totalDeductions.toFixed(2),
      r.totalNetSalary.toFixed(2),
      r.averageNetSalary.toFixed(2),
      r.minSalary.toFixed(2),
      r.maxSalary.toFixed(2),
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `department-payroll-report-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 mb-2 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Directory
          </Link>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Department Payroll Analysis
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Cost-center breakdown, headcount distribution, and salary bands by
            department.
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportReportCSV}
          disabled={report.length === 0}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 disabled:opacity-50 transition-colors cursor-pointer self-start sm:self-auto"
        >
          <Download className="h-4 w-4 text-slate-500" />
          Export Report CSV
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Active Departments
            </span>
            <span className="h-9 w-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Building2 className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-3 text-2xl font-bold text-slate-900 tabular-nums">
            {isLoaded ? report.length : "—"}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Total Headcount
            </span>
            <span className="h-9 w-9 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center">
              <Users className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-3 text-2xl font-bold text-slate-900 tabular-nums">
            {isLoaded ? grandTotals.count : "—"}
          </div>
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
            {isLoaded ? formatINR(grandTotals.totalNet) : "—"}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Overall Avg Salary
            </span>
            <span className="h-9 w-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <TrendingUp className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-3 text-2xl font-bold font-mono text-slate-900 tabular-nums">
            {isLoaded ? formatINR(grandTotals.avgNet) : "—"}
          </div>
        </div>
      </div>

      {/* Visual Payroll Share Chart */}
      {report.length > 0 && (
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">
              Payroll Cost Share by Department
            </h2>
            <span className="text-xs text-slate-500">
              Share of total monthly net disbursement
            </span>
          </div>
          <div className="space-y-3.5">
            {report.map((dept) => {
              const sharePct =
                grandTotals.totalNet > 0
                  ? (dept.totalNetSalary / grandTotals.totalNet) * 100
                  : 0;
              return (
                <div key={dept.department} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2.5">
                      <DepartmentBadge department={dept.department} />
                      <span className="text-xs text-slate-500">
                        {dept.employeeCount} employee
                        {dept.employeeCount > 1 ? "s" : ""}
                      </span>
                    </div>
                    <div className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                      {formatINR(dept.totalNetSalary)}{" "}
                      <span className="text-xs font-normal text-slate-400">
                        ({sharePct.toFixed(1)}%)
                      </span>
                    </div>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      style={{ width: `${Math.max(sharePct, 2)}%` }}
                      className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-violet-500 transition-all duration-500"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Breakdown Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-100 bg-slate-50/60">
          <span className="text-sm font-semibold text-slate-800">
            Department Breakdown
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <th className="py-3 px-4">Department</th>
                <th className="py-3 px-4 text-center">Count</th>
                <th className="py-3 px-4 text-right">Total Basic</th>
                <th className="py-3 px-4 text-right">Total Allowances</th>
                <th className="py-3 px-4 text-right">Total Deductions</th>
                <th className="py-3 px-4 text-right">Total Net Payroll</th>
                <th className="py-3 px-4 text-right">Average</th>
                <th className="py-3 px-4 text-right">Min</th>
                <th className="py-3 px-4 text-right">Max</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {report.length > 0 ? (
                report.map((dept) => (
                  <tr
                    key={dept.department}
                    className="hover:bg-slate-50/90 transition-colors"
                  >
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <DepartmentBadge department={dept.department} />
                    </td>
                    <td className="py-3.5 px-4 text-center font-semibold text-slate-700 tabular-nums">
                      {dept.employeeCount}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-slate-700 tabular-nums whitespace-nowrap">
                      {formatINR(dept.totalBasicSalary)}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-emerald-600 tabular-nums whitespace-nowrap">
                      +{formatINR(dept.totalAllowances)}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-rose-600 tabular-nums whitespace-nowrap">
                      −{formatINR(dept.totalDeductions)}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono font-bold text-slate-900 tabular-nums whitespace-nowrap">
                      {formatINR(dept.totalNetSalary)}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-slate-700 tabular-nums whitespace-nowrap">
                      {formatINR(dept.averageNetSalary)}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-slate-500 tabular-nums whitespace-nowrap">
                      {formatINR(dept.minSalary)}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-slate-500 tabular-nums whitespace-nowrap">
                      {formatINR(dept.maxSalary)}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={9}
                    className="py-12 text-center text-slate-500 text-sm"
                  >
                    No payroll data available.
                  </td>
                </tr>
              )}
            </tbody>
            {report.length > 0 && (
              <tfoot>
                <tr className="bg-slate-900 text-white font-semibold text-sm">
                  <td className="py-3.5 px-4">Total</td>
                  <td className="py-3.5 px-4 text-center tabular-nums">
                    {grandTotals.count}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums whitespace-nowrap">
                    {formatINR(grandTotals.totalBasic)}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono text-emerald-400 tabular-nums whitespace-nowrap">
                    +{formatINR(grandTotals.totalAllowances)}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono text-rose-400 tabular-nums whitespace-nowrap">
                    −{formatINR(grandTotals.totalDeductions)}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono font-bold text-emerald-300 tabular-nums whitespace-nowrap">
                    {formatINR(grandTotals.totalNet)}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums whitespace-nowrap">
                    {formatINR(grandTotals.avgNet)}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono text-slate-300 tabular-nums whitespace-nowrap">
                    {formatINR(grandTotals.minSalary)}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono text-slate-300 tabular-nums whitespace-nowrap">
                    {formatINR(grandTotals.maxSalary)}
                  </td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </div>
    </div>
  );
}
