let basicSalary = 120000;
let yearsOfService = 12;
let performanceRating = 5;
let attendancePercentage = 97;

if (basicSalary < 0) {
    console.log("Invalid basic salary.");
}
else if (yearsOfService < 0) {
    console.log("Invalid years of service.");
}
else if (!Number.isInteger(performanceRating) || performanceRating < 1 || performanceRating > 5) {
    console.log("Invalid performance rating.");
}
else if (attendancePercentage < 0 || attendancePercentage > 100) {
    console.log("Invalid attendance percentage.");
}
else if (attendancePercentage < 80) {
    console.log("No bonus.");
    console.log("Final Salary: LKR " + basicSalary);
}
else {
    let bonusPercentage = 0;

    if (yearsOfService > 10) {
        bonusPercentage += 20;
    }
    else if (yearsOfService > 5) {
        bonusPercentage += 10;
    }

    if (performanceRating === 5) {
        bonusPercentage += 10;

        if (attendancePercentage > 95) {
            bonusPercentage += 5;
        }
    }

    let totalBonus = basicSalary * bonusPercentage / 100;
    let finalSalary = basicSalary + totalBonus;

    console.log("Bonus Percentage: " + bonusPercentage + "%");
    console.log("Total Bonus: LKR " + totalBonus);
    console.log("Final Salary: LKR " + finalSalary);
}