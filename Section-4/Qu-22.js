let currentBalance = 200;
let rechargeAmount = 1200;
let customerType = "Premium";

if (!Number.isFinite(currentBalance) || currentBalance < 0) {
    console.log("Invalid current balance.");
}
else if (!Number.isFinite(rechargeAmount) || rechargeAmount <= 0) {
    console.log("Recharge must be above zero.");
}
else if (customerType !== "Premium" && customerType !== "Regular") {
    console.log("Invalid customer type.");
}
else {
    let bonusPercentage = 0;

    if (rechargeAmount > 1000) {
        bonusPercentage += 10;
    }
    else if (rechargeAmount > 500) {
        bonusPercentage += 5;
    }

    if (customerType === "Premium") {
        bonusPercentage += 5;
    }

    let bonusAmount = rechargeAmount * bonusPercentage / 100;
    let finalBalance = currentBalance + rechargeAmount + bonusAmount;

    console.log("Customer Type: " + customerType);
    console.log("Recharge Amount: LKR " + rechargeAmount);
    console.log("Bonus: LKR " + bonusAmount);
    console.log("Final Balance: LKR " + finalBalance);
}