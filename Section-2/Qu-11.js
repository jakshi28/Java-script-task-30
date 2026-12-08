let depositAmount = 50000;
let accountType = "Fixed Deposit";
let depositPeriodMonths = 12;
let annualInterestRate = 0;

if (depositAmount < 10000) {
    console.log("Minimum deposit amount is LKR 10,000.");
}
else if (depositPeriodMonths <= 0) {
    console.log("Deposit period must be greater than zero months.");
}
else if (accountType === "Savings") {
    annualInterestRate = 5;
}
else if (accountType === "Fixed Deposit") {
    if (depositPeriodMonths < 6) {
        console.log("Fixed deposits must be for at least 6 months.");
    }
    else if (depositPeriodMonths < 12) {
        annualInterestRate = 7;
    }
    else if (depositPeriodMonths < 24) {
        annualInterestRate = 8;
    }
    else {
        annualInterestRate = 10;
    }
}
else {
    console.log("Invalid account type. Choose Savings or Fixed Deposit.");
}

if (annualInterestRate > 0) {
    let interest = depositAmount * (annualInterestRate / 100) * (depositPeriodMonths / 12);
    let finalBalance = depositAmount + interest;

    console.log("Annual Interest Rate: " + annualInterestRate + "%");
    console.log("Interest for " + depositPeriodMonths + " months: LKR " + interest);
    console.log("Final Balance: LKR " + finalBalance);
}