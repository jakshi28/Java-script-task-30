let age = 16;
let educationLevel = "A/Level";
let programmingExperience = true;
let budget = 15000;
let courseFee = 0;

if (age >= 16 && educationLevel === "A/Level") {
    if (programmingExperience === true) {
        courseFee = 12000;
        console.log("allowAdvanced ProgrammingCourse");
    }
    else{
        courseFee = 10000;
        console.log("beginner Programming Course");
    }
} 
    else if (age >= 18 && educationLevel === "O/Level" ) {
       
            courseFee = 12000;
            console.log("basic Programming Course");
        }
        else { 
            console.log("not basic Programming Course");
        }
    
    if (budget >= courseFee) {
        console.log("Eligible for the course");
    }
    else {
        console.log("Not Eligible for the course");
    }

