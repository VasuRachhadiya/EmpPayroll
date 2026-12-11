"use client";

import React from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { EmployeeForm } from "@/components/EmployeeForm";
import { usePayroll } from "@/context/PayrollContext";
import { EmployeeInput } from "@/types/payroll";

export default function EditEmployeePage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { getEmployeeById, updateEmployee, isLoaded } = usePayroll();

  const numericId = Number(params.id);
  const employee = getEmployeeById(numericId);

  if (!isLoaded) {
    return (
      <div className="py-16 text-center text-sm text-slate-500">
        Loading employee record...
      </div>
    );
  }

  if (!employee) {
    return (
      <div className="max-w-lg mx-auto bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-4">
        <h2 className="text-xl font-bold text-slate-900">Employee Not Found</h2>
        <p className="text-sm text-slate-500">
          Cannot edit because this employee record does not exist.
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

  const handleUpdate = (values: EmployeeInput) => {
    updateEmployee(employee.id, values);
    router.push(`/employees/${employee.id}`);
  };

  return (
    <EmployeeForm
      mode="edit"
      initialValues={{
        fullName: employee.fullName,
        email: employee.email,
        department: employee.department,
        designation: employee.designation,
        basicSalary: employee.basicSalary,
        allowances: employee.allowances,
        deductions: employee.deductions,
        joiningDate: employee.joiningDate,
      }}
      onSubmit={handleUpdate}
      cancelHref={`/employees/${employee.id}`}
    />
  );
}
