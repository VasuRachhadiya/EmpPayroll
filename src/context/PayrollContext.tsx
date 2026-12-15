"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { Employee, EmployeeInput, isValidEmployee } from "@/types/payroll";
import { SEED_EMPLOYEES } from "@/data/seedEmployees";

const STORAGE_KEY = "emp_payroll_employees_v1";

interface PayrollContextValue {
  employees: Employee[];
  isLoaded: boolean;
  addEmployee: (input: EmployeeInput) => Employee;
  updateEmployee: (id: number, input: EmployeeInput) => void;
  deleteEmployee: (id: number) => void;
  resetDemoData: () => void;
  getEmployeeById: (id: number) => Employee | undefined;
}

const PayrollContext = createContext<PayrollContextValue | undefined>(undefined);

export function PayrollProvider({ children }: { children: React.ReactNode }) {
  const [employees, setEmployees] = useState<Employee[]>(SEED_EMPLOYEES);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const valid = parsed.filter(isValidEmployee);
          if (valid.length > 0 || parsed.length === 0) {
            setEmployees(valid);
          }
        }
      }
    } catch {
      // Fallback to seed data if localStorage is unavailable or corrupted
    } finally {
      setIsLoaded(true);
    }
  }, []);

  const persist = useCallback((next: Employee[]) => {
    setEmployees(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  const addEmployee = useCallback(
    (input: EmployeeInput): Employee => {
      const nextId =
        employees.length > 0
          ? Math.max(...employees.map((e) => e.id)) + 1
          : 1;
      const created: Employee = { ...input, id: nextId };
      persist([...employees, created]);
      return created;
    },
    [employees, persist]
  );

  const updateEmployee = useCallback(
    (id: number, input: EmployeeInput) => {
      persist(
        employees.map((emp) => (emp.id === id ? { ...input, id } : emp))
      );
    },
    [employees, persist]
  );

  const deleteEmployee = useCallback(
    (id: number) => {
      persist(employees.filter((emp) => emp.id !== id));
    },
    [employees, persist]
  );

  const resetDemoData = useCallback(() => {
    persist(SEED_EMPLOYEES);
  }, [persist]);

  const getEmployeeById = useCallback(
    (id: number) => employees.find((emp) => emp.id === id),
    [employees]
  );

  return (
    <PayrollContext.Provider
      value={{
        employees,
        isLoaded,
        addEmployee,
        updateEmployee,
        deleteEmployee,
        resetDemoData,
        getEmployeeById,
      }}
    >
      {children}
    </PayrollContext.Provider>
  );
}

export function usePayroll(): PayrollContextValue {
  const ctx = useContext(PayrollContext);
  if (!ctx) {
    throw new Error("usePayroll must be used within a PayrollProvider");
  }
  return ctx;
}
