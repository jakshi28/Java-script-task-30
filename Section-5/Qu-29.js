let product1Price = 3000;
let product1Quantity = 2;
let product2Price = 2500;
let product2Quantity = 1;
let product3Price = 4000;
let product3Quantity = 1;
let membership = "Premium";
let paymentMethod = "Card";

if (!Number.isFinite(product1Price) || product1Price < 0 ||
    !Number.isInteger(product1Quantity) || product1Quantity < 0 ||
    !Number.isFinite(product2Price) || product2Price < 0 ||
    !Number.isInteger(product2Quantity) || product2Quantity < 0 ||
    !Number.isFinite(product3Price) || product3Price < 0 ||
    !Number.isInteger(product3Quantity) || product3Quantity < 0) {
    console.log("Invalid product price or quantity.");
}
else if (membership !== "Premium" && membership !== "Regular") {
    console.log("Invalid customer membership.");
}
else if (paymentMethod !== "Card" && paymentMethod !== "Cash") {
    console.log("Invalid payment method.");
}
else {
    let product1Total = product1Price * product1Quantity;
    let product2Total = product2Price * product2Quantity;
    let product3Total = product3Price * product3Quantity;
    let subtotal = product1Total + product2Total + product3Total;

    let discountPercentage = 0;

    if (subtotal > 10000) {
        discountPercentage += 10;
    }
    else if (subtotal > 5000) {
        discountPercentage += 5;
    }

    if (membership === "Premium") {
        discountPercentage += 5;
    }

    let discount = subtotal * discountPercentage / 100;
    let billAfterDiscount = subtotal - discount;
    let cardCharge = 0;

    if (paymentMethod === "Card") {
        cardCharge = billAfterDiscount * 0.02;
    }
    let finalBill = billAfterDiscount + cardCharge;

    let mostExpensiveProduct = "Product 1";
    let highestTotal = product1Total;

    if (product2Total > highestTotal) {
        mostExpensiveProduct = "Product 2";
        highestTotal = product2Total;
    }

    if (product3Total > highestTotal) {
        mostExpensiveProduct = "Product 3";
    }

    console.log("Subtotal: LKR " + subtotal);
    console.log("Discount: LKR " + discount);
    console.log("Card Charge: LKR " + cardCharge);
    console.log("Final Bill: LKR " + finalBill);
    console.log("Most Expensive Product: " + mostExpensiveProduct);
}