let purchaseAmount = 30000;
let customerType = "Premium";
let membershipStatus = "Member";
let discountRate = 0;

if (purchaseAmount > 50000) {
    discountRate = 15;
}
else if (purchaseAmount > 25000) {
    discountRate = 10;
}
else if (purchaseAmount > 10000) {
    discountRate = 5;
}
console.log("Purchase Amount: LKR " + purchaseAmount);

if (customerType === "Premium" && membershipStatus === "Member") {
    discountRate = discountRate + 5;
    console.log("Discount: " + discountRate + "%");
}

let discountAmount = purchaseAmount * discountRate / 100;
let finalBill = purchaseAmount - discountAmount;


console.log("Discount Amount: LKR " + discountAmount);
console.log("Final Bill: LKR " + finalBill);
