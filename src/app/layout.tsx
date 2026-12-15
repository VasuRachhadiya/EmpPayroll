import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { PayrollProvider } from "@/context/PayrollContext";
import { Navbar } from "@/components/Navbar";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "EmpPayroll — Modern Employee Payroll & Compensation Suite",
  description:
    "Manage employee directory, compensation breakdowns, onboarding, printable payslips, and department-wise payroll analytics.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen flex flex-col font-sans antialiased">
        <PayrollProvider>
          <Navbar />
          <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </main>
          <footer className="no-print border-t border-slate-200 bg-white/80 py-5 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
              <span>
                &copy; {new Date().getFullYear()} EmpPayroll &middot; Employee
                Payroll Management System
              </span>
              <span>
                All compensation figures in INR (&#8377;) &middot; Demo mode:
                data stored locally in your browser
              </span>
            </div>
          </footer>
        </PayrollProvider>
      </body>
    </html>
  );
}
