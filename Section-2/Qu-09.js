let electricityUnits = 250;
let electricityBill = 0;
let surcharge = 0;

if (electricityUnits < 0) {
    console.log("Electricity units cannot be negative.");
}
else {
    if (electricityUnits <= 30) {
        electricityBill = electricityUnits * 8;
    }
    else if (electricityUnits <= 60) {
        electricityBill = (30 * 8) + ((electricityUnits - 30) * 10);
    }
    else if (electricityUnits <= 100) {
        electricityBill = (30 * 8) + (30 * 10) + ((electricityUnits - 60) * 16);
    }
    else {
        electricityBill = (30 * 8) + (30 * 10) + (40 * 16) + ((electricityUnits - 100) * 25);
        surcharge = electricityBill * 0.10;
    }

    let finalBill = electricityBill + surcharge;

    console.log("Electricity Units: " + electricityUnits);
    console.log("Electricity Bill: LKR " + electricityBill);
    console.log("Surcharge: LKR " + surcharge);
    console.log("Final Bill: LKR " + finalBill);

    if (finalBill > 5000) {
        console.log("High Electricity Usage");
    }
}
