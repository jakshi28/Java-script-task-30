let customerAge = 35;
let annualIncome = 2500000;
let coverageAmount = 2000000;
let previousClaims = 4;

if (!Number.isInteger(customerAge) || customerAge <= 0) {
    console.log("Invalid customer age.");
}
else if (!Number.isFinite(annualIncome) || annualIncome < 0) {
    console.log("Invalid annual income.");
}
else if (!Number.isFinite(coverageAmount) || coverageAmount <= 0) {
    console.log("Invalid coverage amount.");
}
else if (!Number.isInteger(previousClaims) || previousClaims < 0) {
    console.log("Invalid previous claim history.");
}
else {
    let baseRate;

    if (customerAge < 25) {
        baseRate = 0.15;
    }
    else if (customerAge <= 40) {
        baseRate = 0.10;
    }
    else {
        baseRate = 0.12;
    }

    let basePremium = coverageAmount * baseRate;
    let claimSurcharge = 0;
    let incomeDiscount = 0;

    if (previousClaims > 3) {
        claimSurcharge = basePremium * 0.05;
    }

    if (annualIncome > 2000000) {
        incomeDiscount = basePremium * 0.05;
    }

    let annualPremium = basePremium + claimSurcharge - incomeDiscount;

    console.log("Base Premium: LKR " + basePremium);
    console.log("Previous Claim Surcharge: LKR " + claimSurcharge);
    console.log("Income Discount: LKR " + incomeDiscount);
    console.log("Annual Premium: LKR " + annualPremium);
}