using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Employee_Payroll.Models
{
    public class Employee
    {
        [Key]
        [Display(Name = "Employee ID")]
        public int Id { get; set; }

        [Required(ErrorMessage = "Employee name is required.")]
        [StringLength(100, ErrorMessage = "Name cannot exceed 100 characters.")]
        [Display(Name = "Full Name")]
        public string FullName { get; set; }

        [Required(ErrorMessage = "Email address is required.")]
        [EmailAddress(ErrorMessage = "Invalid email address format.")]
        [Display(Name = "Email Address")]
        public string Email { get; set; }

        [Required(ErrorMessage = "Department is required.")]
        [StringLength(50)]
        public string Department { get; set; }

        [Required(ErrorMessage = "Designation is required.")]
        [StringLength(50)]
        public string Designation { get; set; }

        [Required(ErrorMessage = "Basic salary is required.")]
        [Range(1000, 5000000, ErrorMessage = "Basic Salary must be between 1,000 and 5,000,000.")]
        [Column(TypeName = "decimal(18,2)")]
        [Display(Name = "Basic Salary (₹)")]
        public decimal BasicSalary { get; set; }

        [Required(ErrorMessage = "Allowances is required.")]
        [Range(0, 1000000, ErrorMessage = "Allowances must be 0 or greater.")]
        [Column(TypeName = "decimal(18,2)")]
        [Display(Name = "Allowances (₹)")]
        public decimal Allowances { get; set; }

        [Required(ErrorMessage = "Deductions is required.")]
        [Range(0, 1000000, ErrorMessage = "Deductions must be 0 or greater.")]
        [Column(TypeName = "decimal(18,2)")]
        [Display(Name = "Deductions (₹)")]
        public decimal Deductions { get; set; }

        [Required(ErrorMessage = "Joining date is required.")]
        [DataType(DataType.Date)]
        [Display(Name = "Joining Date")]
        public DateTime JoiningDate { get; set; } = DateTime.Today;

        [NotMapped]
        [Display(Name = "Net Salary (₹)")]
        public decimal NetSalary => BasicSalary + Allowances - Deductions;
    }

    public class DepartmentPayrollReportViewModel
    {
        [Display(Name = "Department")]
        public string Department { get; set; }

        [Display(Name = "Total Employees")]
        public int EmployeeCount { get; set; }

        [Display(Name = "Total Basic Salary")]
        public decimal TotalBasicSalary { get; set; }

        [Display(Name = "Total Allowances")]
        public decimal TotalAllowances { get; set; }

        [Display(Name = "Total Deductions")]
        public decimal TotalDeductions { get; set; }

        [Display(Name = "Total Net Payroll")]
        public decimal TotalNetSalary { get; set; }

        [Display(Name = "Average Net Salary")]
        public decimal AverageNetSalary { get; set; }

        [Display(Name = "Lowest Salary")]
        public decimal MinSalary { get; set; }

        [Display(Name = "Highest Salary")]
        public decimal MaxSalary { get; set; }
    }
}
