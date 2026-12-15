"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calculator,
  Calendar,
  CheckCircle2,
  IndianRupee,
  Mail,
  Briefcase,
  Building2,
  User,
} from "lucide-react";
import {
  DEPARTMENTS,
  EmployeeInput,
  formatINR,
} from "@/types/payroll";

interface EmployeeFormProps {
  mode: "create" | "edit";
  initialValues?: EmployeeInput;
  onSubmit: (values: EmployeeInput) => void;
  cancelHref?: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  department?: string;
  designation?: string;
  basicSalary?: string;
  allowances?: string;
  deductions?: string;
  joiningDate?: string;
}

export function EmployeeForm({
  mode,
  initialValues,
  onSubmit,
  cancelHref = "/",
}: EmployeeFormProps) {
  const today = new Date().toISOString().split("T")[0];

  const [fullName, setFullName] = useState(initialValues?.fullName ?? "");
  const [email, setEmail] = useState(initialValues?.email ?? "");
  const [department, setDepartment] = useState(
    initialValues?.department ?? "IT"
  );
  const [designation, setDesignation] = useState(
    initialValues?.designation ?? ""
  );
  const [basicSalary, setBasicSalary] = useState(
    initialValues ? String(initialValues.basicSalary) : "50000"
  );
  const [allowances, setAllowances] = useState(
    initialValues ? String(initialValues.allowances) : "10000"
  );
  const [deductions, setDeductions] = useState(
    initialValues ? String(initialValues.deductions) : "3000"
  );
  const [joiningDate, setJoiningDate] = useState(
    initialValues?.joiningDate ?? today
  );
  const [errors, setErrors] = useState<FormErrors>({});

  const parsedBasic = Number(basicSalary) || 0;
  const parsedAllowances = Number(allowances) || 0;
  const parsedDeductions = Number(deductions) || 0;
  const grossMonthly = parsedBasic + parsedAllowances;
  const netMonthly = grossMonthly - parsedDeductions;
  const annualCTC = netMonthly * 12;

  const totalBar = parsedBasic + parsedAllowances + parsedDeductions || 1;
  const basicPct = Math.round((parsedBasic / totalBar) * 100);
  const allowancesPct = Math.round((parsedAllowances / totalBar) * 100);
  const deductionsPct = Math.max(0, 100 - basicPct - allowancesPct);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!fullName.trim()) {
      nextErrors.fullName = "Employee name is required.";
    } else if (fullName.trim().length > 100) {
      nextErrors.fullName = "Name cannot exceed 100 characters.";
    }

    if (!email.trim()) {
      nextErrors.email = "Email address is required.";
    } else if (
      email.trim().length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      nextErrors.email = "Invalid email address format.";
    }

    if (!department.trim()) {
      nextErrors.department = "Department is required.";
    }

    if (!designation.trim()) {
      nextErrors.designation = "Designation is required.";
    } else if (designation.trim().length > 50) {
      nextErrors.designation = "Designation cannot exceed 50 characters.";
    }

    if (
      Number.isNaN(parsedBasic) ||
      parsedBasic < 1000 ||
      parsedBasic > 5000000
    ) {
      nextErrors.basicSalary =
        "Basic Salary must be between ₹1,000 and ₹50,00,000.";
    }

    if (
      Number.isNaN(parsedAllowances) ||
      parsedAllowances < 0 ||
      parsedAllowances > 1000000
    ) {
      nextErrors.allowances = "Allowances must be between ₹0 and ₹10,00,000.";
    }

    if (
      Number.isNaN(parsedDeductions) ||
      parsedDeductions < 0 ||
      parsedDeductions > 1000000
    ) {
      nextErrors.deductions = "Deductions must be between ₹0 and ₹10,00,000.";
    }

    if (!joiningDate || !/^\d{4}-\d{2}-\d{2}$/.test(joiningDate)) {
      nextErrors.joiningDate = "Valid joining date is required.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      fullName: fullName.trim(),
      email: email.trim(),
      department,
      designation: designation.trim(),
      basicSalary: parsedBasic,
      allowances: parsedAllowances,
      deductions: parsedDeductions,
      joiningDate,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Link
            href={cancelHref}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 mb-2 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            {mode === "create" ? "Onboard New Employee" : "Edit Employee Profile"}
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            {mode === "create"
              ? "Add a new team member and configure their monthly compensation structure."
              : "Update role details, department assignment, or monthly salary breakdown."}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 space-y-6"
        >
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4">
              Personal &amp; Role Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="emp-fullName"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  Full Name *
                </label>
                <div className="relative">
                  <User className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="emp-fullName"
                    type="text"
                    maxLength={100}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Aarav Sharma"
                    aria-invalid={Boolean(errors.fullName)}
                    className="w-full pl-9 pr-3 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
                {errors.fullName && (
                  <p role="alert" className="text-xs text-rose-600 mt-1">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="emp-email"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="emp-email"
                    type="email"
                    maxLength={254}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full pl-9 pr-3 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
                {errors.email && (
                  <p role="alert" className="text-xs text-rose-600 mt-1">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="emp-department"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  Department *
                </label>
                <div className="relative">
                  <Building2 className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <select
                    id="emp-department"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    aria-invalid={Boolean(errors.department)}
                    className="w-full pl-9 pr-3 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  >
                    {DEPARTMENTS.map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                </div>
                {errors.department && (
                  <p role="alert" className="text-xs text-rose-600 mt-1">
                    {errors.department}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="emp-designation"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  Designation *
                </label>
                <div className="relative">
                  <Briefcase className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="emp-designation"
                    type="text"
                    maxLength={50}
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    placeholder="e.g. Senior Software Engineer"
                    aria-invalid={Boolean(errors.designation)}
                    className="w-full pl-9 pr-3 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
                {errors.designation && (
                  <p role="alert" className="text-xs text-rose-600 mt-1">
                    {errors.designation}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="emp-joiningDate"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  Joining Date *
                </label>
                <div className="relative">
                  <Calendar className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="emp-joiningDate"
                    type="date"
                    value={joiningDate}
                    onChange={(e) => setJoiningDate(e.target.value)}
                    aria-invalid={Boolean(errors.joiningDate)}
                    className="w-full pl-9 pr-3 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
                {errors.joiningDate && (
                  <p role="alert" className="text-xs text-rose-600 mt-1">
                    {errors.joiningDate}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4">
              Monthly Compensation Structure (INR)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="emp-basicSalary"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  Basic Salary (&#8377;) *
                </label>
                <div className="relative">
                  <IndianRupee className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="emp-basicSalary"
                    type="number"
                    min={1000}
                    max={5000000}
                    step="500"
                    value={basicSalary}
                    onChange={(e) => setBasicSalary(e.target.value)}
                    aria-invalid={Boolean(errors.basicSalary)}
                    className="w-full pl-9 pr-3 py-2.5 text-sm font-mono rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
                {errors.basicSalary && (
                  <p role="alert" className="text-xs text-rose-600 mt-1">
                    {errors.basicSalary}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="emp-allowances"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  Allowances (&#8377;) *
                </label>
                <div className="relative">
                  <IndianRupee className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="emp-allowances"
                    type="number"
                    min={0}
                    max={1000000}
                    step="500"
                    value={allowances}
                    onChange={(e) => setAllowances(e.target.value)}
                    aria-invalid={Boolean(errors.allowances)}
                    className="w-full pl-9 pr-3 py-2.5 text-sm font-mono rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
                {errors.allowances && (
                  <p role="alert" className="text-xs text-rose-600 mt-1">
                    {errors.allowances}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="emp-deductions"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  Deductions (&#8377;) *
                </label>
                <div className="relative">
                  <IndianRupee className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="emp-deductions"
                    type="number"
                    min={0}
                    max={1000000}
                    step="500"
                    value={deductions}
                    onChange={(e) => setDeductions(e.target.value)}
                    aria-invalid={Boolean(errors.deductions)}
                    className="w-full pl-9 pr-3 py-2.5 text-sm font-mono rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
                {errors.deductions && (
                  <p role="alert" className="text-xs text-rose-600 mt-1">
                    {errors.deductions}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
            <Link
              href={cancelHref}
              className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            >
              Cancel
            </Link>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm shadow-indigo-500/20 transition-all cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4" />
              {mode === "create" ? "Complete Onboarding" : "Save Changes"}
            </button>
          </div>
        </form>

        <aside className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 space-y-5 sticky top-24">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Calculator className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Live Salary Preview
              </h3>
              <p className="text-xs text-slate-500">
                Updates automatically as you type
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-slate-900 text-white p-4 space-y-1">
            <div className="text-xs font-medium text-slate-400">
              Estimated Net Monthly Pay
            </div>
            <div className="text-2xl font-bold font-mono tabular-nums">
              {formatINR(netMonthly)}
            </div>
            <div className="text-xs text-emerald-400 font-medium pt-1">
              Annualized: {formatINR(annualCTC)} / yr
            </div>
          </div>

          <div className="space-y-2.5 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-slate-600">Basic Salary</span>
              <span className="font-mono font-medium text-slate-900 tabular-nums">
                {formatINR(parsedBasic)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-600">+ Allowances</span>
              <span className="font-mono font-medium text-emerald-600 tabular-nums">
                +{formatINR(parsedAllowances)}
              </span>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <span className="text-slate-600 font-medium">Gross Earnings</span>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                {formatINR(grossMonthly)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-600">− Deductions</span>
              <span className="font-mono font-medium text-rose-600 tabular-nums">
                −{formatINR(parsedDeductions)}
              </span>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-[11px] font-medium text-slate-500 mb-1.5">
              <span>Basic ({basicPct}%)</span>
              <span>Allowances ({allowancesPct}%)</span>
              <span>Ded. ({deductionsPct}%)</span>
            </div>
            <div className="h-2.5 w-full rounded-full overflow-hidden flex bg-slate-100">
              <div
                style={{ width: `${basicPct}%` }}
                className="bg-indigo-600 transition-all"
              />
              <div
                style={{ width: `${allowancesPct}%` }}
                className="bg-emerald-500 transition-all"
              />
              <div
                style={{ width: `${deductionsPct}%` }}
                className="bg-rose-500 transition-all"
              />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
