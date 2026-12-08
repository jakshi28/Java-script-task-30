let customerName = "Nimal";
let packageName = "Standard";
let dataUsage = 18;
let packageLimit = 20;

if (typeof customerName !== "string" || customerName.trim() === "") {
    console.log("Invalid customer name.");
}
else if (typeof packageName !== "string" || packageName.trim() === "") {
    console.log("Invalid package name.");
}
else if (!Number.isFinite(dataUsage) || dataUsage < 0) {
    console.log("Invalid data usage.");
}
else if (!Number.isFinite(packageLimit) || packageLimit <= 0) {
    console.log("Invalid package limit.");
}
else {
    let usagePercentage = dataUsage / packageLimit * 100;
    let usageStatus;

    if (usagePercentage < 50) {
        usageStatus = "Normal";
    }
    else if (usagePercentage <= 80) {
        usageStatus = "Warning";
    }
    else {
        usageStatus = "Critical warning";
    }

    console.log("Customer: " + customerName);
    console.log("Package: " + packageName);
    console.log("Usage: " + usagePercentage + "%");
    console.log("Usage Status: " + usageStatus);

    if (dataUsage > packageLimit) {
        let extraUsage = dataUsage - packageLimit;
        let extraCharge = extraUsage * 100;

        console.log("Additional Usage: " + extraUsage + " GB");
        console.log("Extra Charge: LKR " + extraCharge);
    }
}