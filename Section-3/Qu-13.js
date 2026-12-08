let productPrice = 4500;
let quantity = 5;
let customerMembership = "Premium";
let deliveryLocation = "Colombo";
let discount = 0;
let deliveryCharge = 500;

if (productPrice <= 0) {
    console.log("Invalid product price.");
}
else if (quantity <= 0 || !Number.isInteger(quantity)) {
    console.log("Invalid quantity. Quantity must be a positive whole number.");
}
else {
    let subtotal = productPrice * quantity;

    if (customerMembership === "Premium") {
        discount = subtotal * 0.10;
    }

    if (subtotal > 20000) {
        deliveryCharge = 0;
    }

    let finalBill = subtotal - discount + deliveryCharge;

    console.log("Delivery Location: " + deliveryLocation);
    console.log("Subtotal: LKR " + subtotal);
    console.log("Discount: LKR " + discount);
    console.log("Delivery Charge: LKR " + deliveryCharge);
    console.log("Final Bill: LKR " + finalBill);

    if (finalBill > 50000) {
        console.log("Manager approval is required.");
    }
}