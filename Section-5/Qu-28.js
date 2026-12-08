let attendancePercentage = 72;
let assignmentCompletion = 85;
let examFeeStatus = "Paid";
let accountStatus = "Active";

if (!Number.isFinite(attendancePercentage) || attendancePercentage < 0 || attendancePercentage > 100) {
    console.log("Invalid attendance percentage.");
}
else if (!Number.isFinite(assignmentCompletion) || assignmentCompletion < 0 || assignmentCompletion > 100) {
    console.log("Invalid assignment completion.");
}
else if (examFeeStatus !== "Paid" && examFeeStatus !== "Unpaid") {
    console.log("Invalid exam fee status.");
}
else if (accountStatus !== "Active" && accountStatus !== "Inactive") {
    console.log("Invalid account status.");
}
else {
    let rejected = false;

    if (attendancePercentage < 75) {
        console.log("Rejected: Attendance is below 75%.");
        rejected = true;
    }

    if (assignmentCompletion < 80) {
        console.log("Rejected: Assignment completion is below 80%.");
        rejected = true;
    }

    if (examFeeStatus !== "Paid") {
        console.log("Rejected: Exam fee has not been paid.");
        rejected = true;
    }

    if (accountStatus !== "Active") {
        console.log("Rejected: Account is not active.");
        rejected = true;
    }

    if (!rejected) {
        console.log("Eligible for examination.");
    }
}