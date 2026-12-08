let mark1 = 92;
let mark2 = 87;
let mark3 = 43;

let totalMarks = mark1 + mark2 + mark3;
let averageMarks = totalMarks / 3;

    console.log("Total Marks: " + totalMarks);
    console.log("Average Marks: " + averageMarks);


if (mark1<35 || mark2<35 || mark3<35) {
    console.log("Result: Fail");
} 
   else if (averageMarks >= 75) {
    console.log("Result: Distinction");
} 
   else if (averageMarks >= 60) {
    console.log("Result: Pass");
}  
   else if (averageMarks >= 35) {
    console.log("Result: Fail");
} 
   else {
    console.log("Result: Fail");
}
if (mark1 >= 90 && mark2 >= 90 && mark3 >= 90) {
    console.log("Exceptional Performance");
}