let mathematics = 92;
let science = 73;
let english = 64;
let familyMonthlyIncome = 50000;
let averageMarks = (mathematics + science + english) / 3;

console .log("Average Marks: " + averageMarks);

if (averageMarks >= 85 && familyMonthlyIncome <= 100000) {
    console.log("Eligible for 100%scholarship");
} 
    else if(averageMarks >= 75 && familyMonthlyIncome <= 150000) {
        console.log(" Eligible for 50% scholarship");
}
else{
    console.log("Reject");
}

