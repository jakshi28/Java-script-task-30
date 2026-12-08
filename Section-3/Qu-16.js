let foodBill = 12500;
let customerType = "VIP";
let paymentMethod = "Card";
let numberOfCustomers = 7;

if (!Number.isFinite(foodBill) || foodBill < 0) {
    console.log("Invalid food bill.");
}
else if (numberOfCustomers <= 0 || !Number.isInteger(numberOfCustomers)) {
    console.log("Invalid number of customers.");
}
else if (customerType !== "VIP" && customerType !== "Regular") {
    console.log("Invalid customer type.");
}
else if (paymentMethod !== "Card" && paymentMethod !== "Cash") {
    console.log("Invalid payment method.");
}
else {
    let discountPercentage = 0;

    if (foodBill > 10000) {
        discountPercentage += 10;
    }
    else if (foodBill > 5000) {
        discountPercentage += 5;
    }

    if (customerType === "VIP") {
        discountPercentage += 5;
    }

    if (numberOfCustomers > 5) {
        discountPercentage += 5;
    }

    let discount = foodBill * discountPercentage / 100;
    let finalBill = foodBill - discount;

    console.log("Customer Type: " + customerType);
    console.log("Payment Method: " + paymentMethod);
    console.log("Number of Customers: " + numberOfCustomers);
    console.log("Discount: LKR " + discount);
    console.log("Final Bill: LKR " + finalBill);
}