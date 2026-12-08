let passengerAge = 10;
let ticketClass = "Economy";
let travelDistance = 1200;
let isStudent = false;

let ratePerKm = 0;

if (ticketClass === "Economy") {
    ratePerKm = 15;
}
else if (ticketClass === "Business") {
    ratePerKm = 30;
}
else if (ticketClass === "First Class") {
    ratePerKm = 50;
}
else {
    console.log("Invalid ticket class.");
}

if (ratePerKm > 0) {
    if (!Number.isInteger(passengerAge) || passengerAge <= 0) {
        console.log("Invalid passenger age.");
    }
    else if (!Number.isFinite(travelDistance) || travelDistance <= 0) {
        console.log("Invalid travel distance.");
    }
    else {
        let ticketFare = ratePerKm * travelDistance;
        let discountPercentage = 0;

        if (passengerAge < 12) {
            discountPercentage = 20;
        }
        else if (isStudent === true) {
            discountPercentage = 10;
        }

        let discount = ticketFare * discountPercentage / 100;
        let finalFare = ticketFare - discount;

        if (travelDistance > 1000) {
            finalFare += 2000;
        }

        console.log("Ticket Class: " + ticketClass);
        console.log("Ticket Fare: LKR " + ticketFare);
        console.log("Discount: LKR " + discount);
        console.log("Final Ticket Price: LKR " + finalFare);
    }
}