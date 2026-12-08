let customerAge = 28;
let numberOfDays = 9;
let roomType = "Deluxe";
let availableRooms = 3;
let membership = "Premium";

let dailyRate = 0;

if (roomType === "Standard") {
    dailyRate = 5000;
}
else if (roomType === "Deluxe") {
    dailyRate = 8000;
}
else if (roomType === "Luxury") {
    dailyRate = 15000;
}
else {
    console.log("Invalid room type.");
}

if (dailyRate > 0) {
    if (!Number.isInteger(customerAge) || customerAge < 18) {
        console.log("Booking rejected: Customer must be at least 18 years old.");
    }
    else if (!Number.isInteger(numberOfDays) || numberOfDays <= 0) {
        console.log("Invalid number of days.");
    }
    else if (!Number.isInteger(availableRooms) || availableRooms <= 0) {
        console.log("Booking rejected: No rooms available.");
    }
    else {
        let roomCharge = dailyRate * numberOfDays;
        let discountPercentage = 0;

        if (membership === "Premium") {
            discountPercentage += 10;
        }

        if (numberOfDays > 7) {
            discountPercentage += 5;
        }

        let discount = roomCharge * discountPercentage / 100;
        let finalPayment = roomCharge - discount;

        console.log("Room Type: " + roomType);
        console.log("Number of Days: " + numberOfDays);
        console.log("Room Charge: LKR " + roomCharge);
        console.log("Discount: LKR " + discount);
        console.log("Final Payment: LKR " + finalPayment);
    }
}