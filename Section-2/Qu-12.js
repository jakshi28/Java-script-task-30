let basicSalary = 250000;
let overtimeHours = 10;
let employeeCategory = "Manager";
let overtimePayment = 0;
let allowance = 0;
let tax = 0;

if (basicSalary < 0 || overtimeHours < 0) {
    console.log("Salary and overtime hours cannot be negative.");
}
else {
    overtimePayment = overtimeHours * 500;

    if (basicSalary > 100000) {
        allowance = basicSalary * 0.20;
    }

    let grossSalary = basicSalary + overtimePayment + allowance;

    if (basicSalary > 200000) {
        tax = grossSalary * 0.10;
    }

    let netSalary = grossSalary - tax;

    console.log("Employee Category: " + employeeCategory);
    console.log("Overtime Payment: LKR " + overtimePayment);
    console.log("Allowance: LKR " + allowance);
    console.log("Gross Salary: LKR " + grossSalary);
    console.log("Tax: LKR " + tax);
    console.log("Net Salary: LKR " + netSalary);
}