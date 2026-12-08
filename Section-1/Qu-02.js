let age=23;
let mathematics=85;
let english=78;
let science=92;

let totalMarks = mathematics + english + science;
let averageMarks = totalMarks / 3;

if (age >= 18) {
    if (mathematics>=60 && english>=50 && science>=50) {
        if (averageMarks >= 80) {  
            console.log("Student is eligible for scholarship");
        }
        else if (averageMarks >= 65) {
            console.log("Direct Admission");
        }
        else {
            console.log("Normal Admission");
        }
    }
}
else {
    if (age<18){
        console.log("Student is age not eligible");
    }
    if (averageMarks< 60){
        console.log("Not eligible due to maths");
    }
    if (averageMarks<50){
        console.log("Not eligible due to english ");
    }
    if (averageMarks<50){
         console.log("Not eligible due to science ");
    }
}