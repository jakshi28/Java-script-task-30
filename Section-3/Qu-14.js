let availableStock = 20;
let requestedQuantity = 3;
let productPrice = 45000;

if (!Number.isInteger(availableStock) || availableStock < 0) {
    console.log("Invalid available stock.");
}
else if (availableStock === 0) {
    console.log("Out of Stock");
}
else if (!Number.isInteger(requestedQuantity) || requestedQuantity <= 0) {
    console.log("Invalid requested quantity.");
}
else if (requestedQuantity > availableStock) {
    console.log("Reject: Requested quantity exceeds available stock.");
}
else if (!Number.isFinite(productPrice) || productPrice <= 0) {
    console.log("Invalid product price.");
}
else {
    let remainingStock = availableStock - requestedQuantity;
    let totalPrice = requestedQuantity * productPrice;

    console.log("Remaining Stock: " + remainingStock);
    console.log("Total Price: LKR " + totalPrice);

    if (remainingStock < 5) {
        console.log("Low Stock Alert");
    }

    if (totalPrice > 100000) {
        console.log("Manager approval is required.");
    }
}