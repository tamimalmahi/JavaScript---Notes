let mark = prompt("Enter Marks");
if (mark >= 80 && mark <= 100) {
    console.log("Grade -> A");
} else if(mark >= 70 && mark <= 79) {
    console.log("Grade -> B");
} else if(mark >= 60 && mark <= 69) {
    console.log("Grade -> C");
} else if(mark >= 50 && mark <= 59) {
    console.log("Grade -> D");
} else if(mark >= 0 && mark <= 49){
    console.log("Fail");
    console.log("Better Luck next time!");
} else {
    console.log("Invalid Staitment");
}