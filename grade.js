//grade.js -grade for a score form 0 to 100
const score =87;
let grade;

if (score >=91) {
grade ="A";
} else if (score >= 81) {
grade = "B";
} else if (score >= 71) {
grade = "C";  
} else if (score >= 61) {
grade = "D";
} else if (score >= 51) {
grade = "E";
} else {
grade = "F";
}
const status = score >= 51 ? "passed" : "not passed";
switch (grade) {
case "A":
  console.log("passed");
  break;
case "B":
    console.log("passed");
    break;
case "C":
    console.log("passed");
    break;
case "D":
    console.log("passed");
    break;
case "E":
    console.log("passed");
    break;
case "F":
    console.log("not passed");
    break;
    default:
        console.log("Incorrect assessment");
} 
console.log(`Score: ${score}, Grade: ${grade}, Status: ${status}`);