let accountBalance = 1000;
let withdrawalAmount = 200;
let accountStatus = "Active";
let dailyWithdrawalLimit = 500;

if (accountStatus == "Active") {
    console.log("Account is active.");
}
else if (withdrawalAmount <= 0) {
    console.log("Withdrawal amount must be greater than zero.");
}
else if (withdrawalAmount > dailyWithdrawalLimit) {
    console.log("Withdrawal amount exceeds the daily limit.");
}
else if (withdrawalAmount > accountBalance) {
    console.log("Insufficient account balance.");
}
else {
    let remainingBalance = accountBalance - withdrawalAmount;

    if (remainingBalance < 1000) {
        console.log("Low-balance warning. Remaining balance: LKR " + remainingBalance);
    }
    else {
        console.log("Withdrawal successful.");
        console.log("Remaining balance: LKR " + remainingBalance);
    }
}