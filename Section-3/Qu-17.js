let vehicleType = "Car";
let rentalDays = 18;
let customerAge = 25;
let hasValidLicense = true;

let dailyRate = 0;

if (vehicleType === "Bike") {
    dailyRate = 2000;
}
else if (vehicleType === "Car") {
    dailyRate = 5000;
}
else if (vehicleType === "Van") {
    dailyRate = 8000;
}
else {
    console.log("Invalid vehicle type.");
}

if (dailyRate > 0) {
    if (!Number.isInteger(rentalDays) || rentalDays <= 0) {
        console.log("Invalid rental days.");
    }
    else if (customerAge < 21) {
        console.log("Rental rejected: Customer must be at least 21 years old.");
    }
    else if (hasValidLicense !== true) {
        console.log("Rental rejected: A valid driving license is required.");
    }
    else {
        let rentalCost = dailyRate * rentalDays;
        let discountPercentage = 0;

        if (rentalDays > 15) {
            discountPercentage = 20;
        }
        else if (rentalDays > 7) {
            discountPercentage = 10;
        }

        let discount = rentalCost * discountPercentage / 100;
        let totalRentalCost = rentalCost - discount;

        console.log("Vehicle Type: " + vehicleType);
        console.log("Rental Days: " + rentalDays);
        console.log("Rental Cost: LKR " + rentalCost);
        console.log("Discount: LKR " + discount);
        console.log("Total Rental Cost: LKR " + totalRentalCost);
    }
}