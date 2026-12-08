let vehicleType = "Car";
let speedLimit = 50;
let actualSpeed = 78;
let previousViolations = 4;

if (typeof vehicleType !== "string" || vehicleType.trim() === "") {
    console.log("Invalid vehicle type.");
}
else if (!Number.isFinite(speedLimit) || speedLimit <= 0) {
    console.log("Invalid speed limit.");
}
else if (!Number.isFinite(actualSpeed) || actualSpeed < 0) {
    console.log("Invalid actual speed.");
}
else if (!Number.isInteger(previousViolations) || previousViolations < 0) {
    console.log("Invalid previous violations.");
}
else {
    let excessSpeed = actualSpeed - speedLimit;
    let fine = 0;

    if (excessSpeed <= 0) {
        console.log("No fine.");
    }
    else if (excessSpeed <= 10) {
        fine = 1000;
        console.log("Fine: LKR " + fine);
    }
    else if (excessSpeed <= 20) {
        fine = 2000;
        console.log("Fine: LKR " + fine);
    }
    else {
        fine = 5000;
        console.log("Fine: LKR " + fine);
    }

    if (previousViolations > 3) {
        console.log("High Risk Driver");
    }
}