let accountBalance = 25000;
let transactionType = "Withdraw";
let transactionAmount = 5000;
let accountStatus = "Active";
let dailyTransactionCount = 2;

let transactionStatus = "";

if (accountStatus !== "Active") {
    transactionStatus = "Rejected: Account is inactive.";
}
else if (!Number.isFinite(accountBalance) || accountBalance < 0) {
    transactionStatus = "Rejected: Invalid account balance.";
}
else if (!Number.isFinite(transactionAmount) || transactionAmount <= 0) {
    transactionStatus = "Rejected: Amount must be above zero.";
}
else if (!Number.isInteger(dailyTransactionCount) || dailyTransactionCount < 0) {
    transactionStatus = "Rejected: Invalid daily transaction count.";
}
else if (transactionType === "Deposit") {
    if (transactionAmount > 500000) {
        transactionStatus = "Verification required. Deposit not completed.";
    }
    else {
        accountBalance += transactionAmount;
        dailyTransactionCount++;
        transactionStatus = "Deposit successful.";
    }
}
else if (transactionType === "Withdraw") {
    if (dailyTransactionCount >= 5) {
        transactionStatus = "Rejected: Maximum 5 daily transactions reached.";
    }
    else if (transactionAmount > accountBalance) {
        transactionStatus = "Rejected: Insufficient balance.";
    }
    else {
        accountBalance -= transactionAmount;
        dailyTransactionCount++;
        transactionStatus = "Withdrawal successful.";

        if (accountBalance < 1000) {
            console.log("Warning: Remaining balance is below LKR 1,000.");
        }
    }
}
else if (transactionType === "Transfer") {
    let transferTotal = transactionAmount + 100;

    if (transferTotal > accountBalance) {
        transactionStatus = "Rejected: Insufficient balance for transfer and fee.";
    }
    else {
        accountBalance -= transferTotal;
        dailyTransactionCount++;
        transactionStatus = "Transfer successful. LKR 100 fee applied.";
    }
}
else {
    transactionStatus = "Rejected: Invalid transaction type.";
}

console.log("Transaction Status: " + transactionStatus);
console.log("Updated Balance: LKR " + accountBalance);
console.log("Daily Transaction Count: " + dailyTransactionCount);