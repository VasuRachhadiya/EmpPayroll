using System;
using System.Linq;
using Microsoft.EntityFrameworkCore;
using Employee_Payroll.Models;

namespace Employee_Payroll.Data
{
    public class PayrollDbContext : DbContext
    {
        public PayrollDbContext(DbContextOptions<PayrollDbContext> options) : base(options)
        {
        }

        public DbSet<Employee> Employees { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Employee>(entity =>
            {
                entity.Property(e => e.BasicSalary).HasColumnType("decimal(18,2)");
                entity.Property(e => e.Allowances).HasColumnType("decimal(18,2)");
                entity.Property(e => e.Deductions).HasColumnType("decimal(18,2)");
            });
        }
    }

    public static class DbInitializer
    {
        public static void Initialize(PayrollDbContext context)
        {
            context.Database.EnsureCreated();

            if (context.Employees.Any())
            {
                return;
            }

            var employees = new Employee[]
            {
                new Employee
                {
                    FullName = "Aarav Sharma",
                    Email = "aarav.sharma@example.com",
                    Department = "IT",
                    Designation = "Senior Software Engineer",
                    BasicSalary = 80000m,
                    Allowances = 15000m,
                    Deductions = 5000m,
                    JoiningDate = new DateTime(2022, 3, 15)
                },
                new Employee
                {
                    FullName = "Priya Patel",
                    Email = "priya.patel@example.com",
                    Department = "IT",
                    Designation = "Full Stack Developer",
                    BasicSalary = 60000m,
                    Allowances = 12000m,
                    Deductions = 4000m,
                    JoiningDate = new DateTime(2023, 1, 10)
                },
                new Employee
                {
                    FullName = "Rahul Verma",
                    Email = "rahul.verma@example.com",
                    Department = "IT",
                    Designation = "Database Administrator",
                    BasicSalary = 65000m,
                    Allowances = 10000m,
                    Deductions = 4500m,
                    JoiningDate = new DateTime(2021, 8, 20)
                },
                new Employee
                {
                    FullName = "Sneha Desai",
                    Email = "sneha.desai@example.com",
                    Department = "HR",
                    Designation = "HR Manager",
                    BasicSalary = 70000m,
                    Allowances = 14000m,
                    Deductions = 4500m,
                    JoiningDate = new DateTime(2020, 6, 1)
                },
                new Employee
                {
                    FullName = "Ananya Joshi",
                    Email = "ananya.joshi@example.com",
                    Department = "HR",
                    Designation = "Talent Acquisition Specialist",
                    BasicSalary = 45000m,
                    Allowances = 8000m,
                    Deductions = 3000m,
                    JoiningDate = new DateTime(2023, 7, 18)
                },
                new Employee
                {
                    FullName = "Vikram Mehta",
                    Email = "vikram.mehta@example.com",
                    Department = "Finance",
                    Designation = "Senior Financial Analyst",
                    BasicSalary = 75000m,
                    Allowances = 15000m,
                    Deductions = 6000m,
                    JoiningDate = new DateTime(2019, 11, 5)
                },
                new Employee
                {
                    FullName = "Pooja Nair",
                    Email = "pooja.nair@example.com",
                    Department = "Finance",
                    Designation = "Payroll Accountant",
                    BasicSalary = 52000m,
                    Allowances = 9000m,
                    Deductions = 3500m,
                    JoiningDate = new DateTime(2022, 9, 12)
                },
                new Employee
                {
                    FullName = "Rohan Gupta",
                    Email = "rohan.gupta@example.com",
                    Department = "Marketing",
                    Designation = "Digital Marketing Lead",
                    BasicSalary = 58000m,
                    Allowances = 11000m,
                    Deductions = 3800m,
                    JoiningDate = new DateTime(2021, 4, 25)
                },
                new Employee
                {
                    FullName = "Divya Shah",
                    Email = "divya.shah@example.com",
                    Department = "Marketing",
                    Designation = "Content Strategist",
                    BasicSalary = 42000m,
                    Allowances = 7500m,
                    Deductions = 2800m,
                    JoiningDate = new DateTime(2023, 10, 2)
                }
            };

            context.Employees.AddRange(employees);
            context.SaveChanges();
        }
    }
}
