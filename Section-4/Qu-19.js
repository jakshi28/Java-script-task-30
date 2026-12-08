let patientAge = 75;
let bodyTemperature = 39.5;
let heartRate = 145;
let oxygenLevel = 88;

if (!Number.isInteger(patientAge) || patientAge <= 0) {
    console.log("Invalid patient age.");
}
else if (bodyTemperature < 30 || bodyTemperature > 45) {
    console.log("Invalid body temperature.");
}
else if (heartRate < 20 || heartRate > 250) {
    console.log("Invalid heart rate.");
}
else if (oxygenLevel < 50 || oxygenLevel > 100) {
    console.log("Invalid oxygen level.");
}
else {
    let priority;

    if (bodyTemperature >= 40 || bodyTemperature <= 32 ||
        heartRate >= 140 || heartRate <= 40 || oxygenLevel < 90) {
        priority = "Emergency";
    }
    else if (bodyTemperature >= 38.5 || bodyTemperature <= 35 ||
        heartRate >= 110 || heartRate <= 50 || oxygenLevel < 94) {
        priority = "High Priority";
    }
    else {
        priority = "Normal Priority";
    }

    console.log("Patient Age: " + patientAge);
    console.log("Body Temperature: " + bodyTemperature + " C");
    console.log("Heart Rate: " + heartRate + " bpm");
    console.log("Oxygen Level: " + oxygenLevel + "%");
    console.log("Priority: " + priority);
}