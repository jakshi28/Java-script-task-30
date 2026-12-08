let mark1= 92;
let mark2= 55;
let mark3= 55;
let highestMark = Math.max(mark1, mark2, mark3);
let lowestMark = Math.min(mark1, mark2, mark3);
let average = (mark1 + mark2 + mark3) / 3;

console.log("Highest Mark: " + highestMark);
console.log("Lowest Mark: " + lowestMark);
console.log("Average Marks: " + average);

if (mark1==mark2 || mark2==mark3 || mark1==mark3) {
    console.log("There are tie marks among the three students.");
} 
else if (highestMark >=90) {
    console.log("Outstanding class performance ");
}
else if (average <= 40) {
    console.log("Class needs improvement.");
}