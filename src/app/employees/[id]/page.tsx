"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Mail,
  Pencil,
  Printer,
  ShieldCheck,
} from "lucide-react";
import { usePayroll } from "@/context/PayrollContext";
import {
  calculateNetSalary,
  formatDate,
  formatINR,
  getInitials,
  getTenureLabel,
} from "@/types/payroll";
import { DepartmentBadge } from "@/components/DepartmentBadge";

export default function EmployeeDetailsPage() {
  const params = useParams<{ id: string }>();
  const { getEmployeeById, isLoaded } = usePayroll();

  const numericId = Number(params.id);
  const employee = getEmployeeById(numericId);

  if (!isLoaded) {
    return (
      <div className="py-16 text-center text-sm text-slate-500">
        Loading employee profile...
      </div>
    );
  }

  if (!employee) {
    return (
      <div className="max-w-lg mx-auto bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-4">
        <h2 className="text-xl font-bold text-slate-900">Employee Not Found</h2>
        <p className="text-sm text-slate-500">
          The requested employee record does not exist or may have been removed.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Directory
        </Link>
      </div>
    );
  }

  const grossSalary = employee.basicSalary + employee.allowances;
  const netSalary = calculateNetSalary(employee);
  const annualCTC = netSalary * 12;

  const totalBar =
    employee.basicSalary + employee.allowances + employee.deductions || 1;
  const basicPct = Math.round((employee.basicSalary / totalBar) * 100);
  const allowancesPct = Math.round((employee.allowances / totalBar) * 100);
  const deductionsPct = Math.max(0, 100 - basicPct - allowancesPct);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Directory
        </Link>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <Printer className="h-4 w-4 text-slate-500" />
            Print Payslip
          </button>
          <Link
            href={`/employees/${employee.id}/edit`}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm shadow-indigo-500/20 transition-all"
          >
            <Pencil className="h-4 w-4" />
            Edit Profile
          </Link>
        </div>
      </div>

      {/* Payslip / Profile Card */}
      <div className="print-only-card bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="bg-slate-900 text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 text-white text-xl font-bold flex items-center justify-center shrink-0 shadow-lg">
              {getInitials(employee.fullName)}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl font-bold tracking-tight">
                  {employee.fullName}
                </h1>
                <DepartmentBadge department={employee.department} />
              </div>
              <p className="text-slate-300 text-sm mt-1">
                {employee.designation}
              </p>
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 mt-2.5">
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5" />
                  {employee.email}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />
                  Joined {formatDate(employee.joiningDate)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  Tenure: {getTenureLabel(employee.joiningDate)}
                </span>
              </div>
            </div>
          </div>

          <div className="sm:text-right bg-white/5 rounded-xl p-4 border border-white/10">
            <div className="text-xs font-medium text-slate-400 uppercase tracking-wider">
              Net Monthly Pay
            </div>
            <div className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-emerald-400 mt-1">
              {formatINR(netSalary)}
            </div>
            <div className="text-xs text-slate-400 mt-1">
              Annual Net: {formatINR(annualCTC)}
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {/* Visual Composition */}
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-slate-600 mb-2">
              <span>Compensation Composition</span>
              <span>
                Basic {basicPct}% &middot; Allowances {allowancesPct}% &middot;
                Deductions {deductionsPct}%
              </span>
            </div>
            <div className="h-3 w-full rounded-full overflow-hidden flex bg-slate-100">
              <div style={{ width: `${basicPct}%` }} className="bg-indigo-600" />
              <div
                style={{ width: `${allowancesPct}%` }}
                className="bg-emerald-500"
              />
              <div
                style={{ width: `${deductionsPct}%` }}
                className="bg-rose-500"
              />
            </div>
          </div>

          {/* Salary Breakdown Table */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-3">
              Monthly Salary Statement
            </h2>
            <div className="rounded-xl border border-slate-200 overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="py-3 px-4 text-left">Component</th>
                    <th className="py-3 px-4 text-left">Type</th>
                    <th className="py-3 px-4 text-right">Amount (INR)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="py-3.5 px-4 font-medium text-slate-900">
                      Basic Salary
                    </td>
                    <td className="py-3.5 px-4 text-slate-500">Earning</td>
                    <td className="py-3.5 px-4 text-right font-mono text-slate-900 tabular-nums">
                      {formatINR(employee.basicSalary)}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-4 font-medium text-slate-900">
                      Allowances (HRA / Conveyance / Special)
                    </td>
                    <td className="py-3.5 px-4 text-emerald-600 font-medium">
                      Earning
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-emerald-600 tabular-nums">
                      +{formatINR(employee.allowances)}
                    </td>
                  </tr>
                  <tr className="bg-slate-50/70">
                    <td className="py-3 px-4 font-semibold text-slate-800">
                      Gross Monthly Earnings
                    </td>
                    <td className="py-3 px-4 text-slate-500">Subtotal</td>
                    <td className="py-3 px-4 text-right font-mono font-semibold text-slate-900 tabular-nums">
                      {formatINR(grossSalary)}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-4 font-medium text-slate-900">
                      Deductions (PF / Tax / Insurance)
                    </td>
                    <td className="py-3.5 px-4 text-rose-600 font-medium">
                      Deduction
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-rose-600 tabular-nums">
                      −{formatINR(employee.deductions)}
                    </td>
                  </tr>
                </tbody>
                <tfoot>
                  <tr className="bg-indigo-50/70 border-t border-indigo-100">
                    <td
                      colSpan={2}
                      className="py-4 px-4 font-bold text-slate-900 text-base"
                    >
                      Net Monthly Salary Payable
                    </td>
                    <td className="py-4 px-4 text-right font-mono font-bold text-indigo-700 text-lg tabular-nums">
                      {formatINR(netSalary)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-100">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              System-generated compensation statement &middot; EmpPayroll
            </span>
            <span>Employee ID: #{employee.id}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
