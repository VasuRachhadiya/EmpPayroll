using System;
using System.Linq;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Employee_Payroll.Data;
using Employee_Payroll.Models;

namespace Employee_Payroll.Controllers
{
    public class EmployeesController : Controller
    {
        private readonly PayrollDbContext _context;

        public EmployeesController(PayrollDbContext context)
        {
            _context = context;
        }

        public IActionResult Index(string searchString, string departmentFilter)
        {
            var query = _context.Employees.AsQueryable();

            if (!string.IsNullOrEmpty(searchString))
            {
                query = query.Where(e => e.FullName.Contains(searchString) || e.Designation.Contains(searchString));
            }

            if (!string.IsNullOrEmpty(departmentFilter))
            {
                query = query.Where(e => e.Department == departmentFilter);
            }

            ViewBag.DepartmentList = _context.Employees
                .Select(e => e.Department)
                .Distinct()
                .OrderBy(d => d)
                .ToList();

            ViewBag.CurrentSearch = searchString;
            ViewBag.CurrentDepartment = departmentFilter;

            return View(query.OrderBy(e => e.Department).ThenBy(e => e.FullName).ToList());
        }

        public IActionResult DepartmentReport()
        {
            var report = _context.Employees
                .GroupBy(e => e.Department)
                .Select(g => new DepartmentPayrollReportViewModel
                {
                    Department = g.Key,
                    EmployeeCount = g.Count(),
                    TotalBasicSalary = g.Sum(e => e.BasicSalary),
                    TotalAllowances = g.Sum(e => e.Allowances),
                    TotalDeductions = g.Sum(e => e.Deductions),
                    TotalNetSalary = g.Sum(e => e.BasicSalary + e.Allowances - e.Deductions),
                    AverageNetSalary = g.Average(e => e.BasicSalary + e.Allowances - e.Deductions),
                    MinSalary = g.Min(e => e.BasicSalary + e.Allowances - e.Deductions),
                    MaxSalary = g.Max(e => e.BasicSalary + e.Allowances - e.Deductions)
                })
                .OrderBy(r => r.Department)
                .ToList();

            if (_context.Employees.Any())
            {
                ViewBag.GrandEmployeeCount = _context.Employees.Count();
                ViewBag.GrandTotalPayroll = _context.Employees.Sum(e => e.BasicSalary + e.Allowances - e.Deductions);
                ViewBag.OverallAverageSalary = _context.Employees.Average(e => e.BasicSalary + e.Allowances - e.Deductions);
                ViewBag.TotalAllowances = _context.Employees.Sum(e => e.Allowances);
                ViewBag.TotalDeductions = _context.Employees.Sum(e => e.Deductions);
            }
            else
            {
                ViewBag.GrandEmployeeCount = 0;
                ViewBag.GrandTotalPayroll = 0m;
                ViewBag.OverallAverageSalary = 0m;
                ViewBag.TotalAllowances = 0m;
                ViewBag.TotalDeductions = 0m;
            }

            return View(report);
        }

        [HttpGet]
        public IActionResult Onboard()
        {
            PopulateDepartmentDropDown();
            return View(new Employee { JoiningDate = DateTime.Today });
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public IActionResult Onboard(Employee employee)
        {
            if (ModelState.IsValid)
            {
                _context.Employees.Add(employee);
                _context.SaveChanges();
                return RedirectToAction(nameof(Index));
            }

            PopulateDepartmentDropDown(employee.Department);
            return View(employee);
        }

        [HttpGet]
        public IActionResult Edit(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var employee = _context.Employees.Find(id);
            if (employee == null)
            {
                return NotFound();
            }

            PopulateDepartmentDropDown(employee.Department);
            return View(employee);
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public IActionResult Edit(int id, Employee employee)
        {
            if (id != employee.Id)
            {
                return NotFound();
            }

            if (ModelState.IsValid)
            {
                _context.Update(employee);
                _context.SaveChanges();
                return RedirectToAction(nameof(Index));
            }

            PopulateDepartmentDropDown(employee.Department);
            return View(employee);
        }

        public IActionResult Details(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var employee = _context.Employees.Find(id);
            if (employee == null)
            {
                return NotFound();
            }

            return View(employee);
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public IActionResult Delete(int id)
        {
            var employee = _context.Employees.Find(id);
            if (employee != null)
            {
                _context.Employees.Remove(employee);
                _context.SaveChanges();
            }

            return RedirectToAction(nameof(Index));
        }

        private void PopulateDepartmentDropDown(object selectedDepartment = null)
        {
            var departments = new[] { "IT", "HR", "Finance", "Marketing", "Operations", "Sales" };
            ViewBag.DepartmentList = new SelectList(departments, selectedDepartment);
        }
    }
}
