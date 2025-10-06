let names = ["Hulk", "Ironman", "captainMarvel", "Thor", "Spidy"];
let marks = [87, 110, 100, 23, 78];
let avg = 0, totMark = 0;

console.log("Obtained marks of students:");
for(let i = 0; i < names.length; i++){
    console.log(`${i + 1}. ${names[i]} -> ${marks[i]}`);
}

for(let mark of marks)
    totMark += mark;

avg = totMark / marks.length;
console.log(`The avarage of of the class: ${avg}`);
totMark = 0;

names.push("Antman", "blackPanther", "drStrange");//changes the main array & add the new value in last
marks.push(99, 95, 100);

console.log("\nObtained marks of students(after adding 3 more):");
for(let i = 0; i < names.length; i++){
    console.log(`${i + 1}. ${names[i]} -> ${marks[i]}`);
    totMark += marks[i];
}
console.log(`The avarage of of the class: ${totMark / marks.length}`);

let dltName = names.pop();
let dltMark = marks.pop();
console.log(`\n${names.toString()} | Deleted: ${dltName} | Present students: ${names.length}`);//toString works to convert an array to string
console.log(`${marks} | deleted: ${dltMark} | mark is available of '${marks.length}' students.`);

let dcNames = ["Superman", "Batman"];
let combineClass = names.concat(dcNames);//we can write add multiple arrays togather
//let combineClass = names + dcNames; <- we can aslo use this, but it returns a string value
console.log(`\n`);
console.log(combineClass);

dcNames.unshift("Aquaman");//changes the main array & add the new value in first
console.log(`\n`);
console.log(dcNames);

let dltNameMV = names.shift();
console.log(`\nDeleted name: ${dltNameMV}`);
console.log(names);//["Ironman","captainMarvel","Thor","Spidy","Antman","blackPanther"]

console.log(names.slice(1,3));//starts from 1st index and ends before last index