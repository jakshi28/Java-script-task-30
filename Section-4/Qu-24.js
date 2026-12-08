let yearsOfExperience = 4;
let performanceScore = 92;
let attendancePercentage = 95;
let completedProjects = 6;

if (!Number.isFinite(yearsOfExperience) || yearsOfExperience < 0) {
    console.log("Invalid years of experience.");
}
else if (!Number.isFinite(performanceScore) || performanceScore < 0 || performanceScore > 100) {
    console.log("Invalid performance score.");
}
else if (!Number.isFinite(attendancePercentage) || attendancePercentage < 0 || attendancePercentage > 100) {
    console.log("Invalid attendance percentage.");
}
else if (!Number.isInteger(completedProjects) || completedProjects < 0) {
    console.log("Invalid completed projects.");
}
else if (yearsOfExperience >= 2 &&
    performanceScore >= 75 &&
    attendancePercentage >= 90 &&
    completedProjects >= 5) {

    if (performanceScore > 90) {
        console.log("Senior Promotion");
    }
    else if (performanceScore > 80) {
        console.log("Team Leader Promotion");
    }
    else {
        console.log("Junior Promotion Eligible");
    }
}
else {
    console.log("Not eligible for promotion.");
}