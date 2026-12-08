let totalDays = 75;
let attendedDays = 50;
let assignmentCompletionPercentage = 85;
let attendancePercentage = (attendedDays / totalDays) * 100;

if (attendancePercentage >= 90 && assignmentCompletionPercentage >= 80) {
    console.log("Excellent!");
} 
    else if (attendancePercentage >= 75 ) {
        if (assignmentCompletionPercentage >= 80) {
            console.log("Eligible for examination");
        }
        else {
            console.log("Not eligible for examination due to low assignment completion");
        }
    }else if (attendancePercentage >= 60) {
         console.log("warning");
        }
        else {
            console.log("Not eligible for examination");
            
            }
    
    