"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { EmployeeForm } from "@/components/EmployeeForm";
import { usePayroll } from "@/context/PayrollContext";
import { EmployeeInput } from "@/types/payroll";

export default function OnboardPage() {
  const router = useRouter();
  const { addEmployee } = usePayroll();

  const handleCreate = (values: EmployeeInput) => {
    const created = addEmployee(values);
    router.push(`/employees/${created.id}`);
  };

  return <EmployeeForm mode="create" onSubmit={handleCreate} cancelHref="/" />;
}
