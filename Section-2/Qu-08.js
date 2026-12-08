let age = 35;
let monthlySalary = 90000;
let existingMonthlyLoanPayments = 30000;
let requestedLoanAmount = 500000;
let loanCategory = "";

if (age <= 21 || age >= 60) {
    console.log(" Age must be between 21 and 60.");
}
else if (monthlySalary <= 50000) {
    console.log(" Monthly salary must be at least LKR 50,000.");
}
else if (existingMonthlyLoanPayments > monthlySalary * 0.4) {
    console.log(" Existing monthly loan payments exceed 40% of salary.");
}
else {
    if (monthlySalary > 150000) {
        loanCategory = "Premium";
    }
    else if (monthlySalary > 75000) {
        loanCategory = "Standard";
    }
    else {
        loanCategory = "Basic";
    }

    console.log("Eligible for a " + loanCategory + " loan.");
    console.log("Requested loan amount: LKR " + requestedLoanAmount);
}
