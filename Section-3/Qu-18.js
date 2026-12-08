let currentStock = 65;
let minimumStockLevel = 100;
let sellingPrice = 500;
let supplierPurchasePrice = 420;
let availableBudget = 30000;

if (!Number.isInteger(currentStock) || currentStock < 0) {
    console.log("Invalid current stock.");
}
else if (!Number.isInteger(minimumStockLevel) || minimumStockLevel <= 0) {
    console.log("Invalid minimum stock level.");
}
else if (sellingPrice <= 0 || supplierPurchasePrice <= 0) {
    console.log("Invalid price.");
}
else if (availableBudget < 0) {
    console.log("Invalid available budget.");
}
else if (currentStock < minimumStockLevel) {
    let quantityNeeded = minimumStockLevel - currentStock;
    let purchaseCost = quantityNeeded * supplierPurchasePrice;

    console.log("Quantity Needed: " + quantityNeeded);
    console.log("Purchase Cost: LKR " + purchaseCost);

    if (purchaseCost <= availableBudget) {
        console.log("Purchase approved: Budget is sufficient.");
    }
    else {
        console.log("Purchase rejected: Budget is insufficient.");
    }

    let profitPerUnit = sellingPrice - supplierPurchasePrice;
    let profitMargin = sellingPrice > 0
        ? profitPerUnit / sellingPrice * 100
        : 0;

    console.log("Expected Profit per Unit: LKR " + profitPerUnit);
    console.log("Profit Margin: " + profitMargin + "%");

    if (profitMargin < 10) {
        console.log("Low Profit Margin");
    }
}
else {
    let profitPerUnit = sellingPrice - supplierPurchasePrice;
    let profitMargin = sellingPrice > 0
        ? profitPerUnit / sellingPrice * 100
        : 0;

    console.log("Stock level is sufficient.");
    console.log("Expected Profit per Unit: LKR " + profitPerUnit);
    console.log("Profit Margin: " + profitMargin + "%");

    if (profitMargin < 10) {
        console.log("Low Profit Margin");
    }
}