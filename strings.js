let str = "  Tamim Al Mahi  ";
let str2 = "\tDIU SWE 45\t";

str = str.toUpperCase();// str = TAMIM AL MAHI
console.log(str);
console.log(str.toUpperCase());
str = str.trim();
console.log(str);//removes first and last whitespaces

console.log(str.slice(0, 5));
console.log(str.slice(0, 4));

console.log(str.concat(str2));
console.log(str2.concat(str));
console.log(str + str2);
console.log("Name:\t" + str + "\tStdOf:" + str2);

let name = "Rohan Khan Rohan";
console.log(`String name = ${name}, but after using 'replace' function it becames`)
console.log(name.replace("Kahn", "Kazi"));
console.log(name.replace("Rohan", "Saccho"));
console.log(name.replaceAll("Rohan", "Saccho"));
let firstIndex = name.indexOf("Rohan");
console.log(name.indexOf("Rohan")); //the index number where the word Mahi start with
console.log(`${name.indexOf("Saccho")} <- -1 because the char 'x' is not present in '${name}' string`);
console.log(`${name.indexOf("Rohan", firstIndex + 1)}`)

if(str.includes("MD"))
    console.log(`'MD' found in ${str}`);
else
    console.log(`'MD' not found in ${str}`);
//
if(str.startsWith("MD"))
    console.log(`${str} strats in 'MD'`);
else
    console.log(`${str} not starts with 'MD'`);
//
if (str.endsWith("Islam"))
    console.log(`${str} ends with 'Islam'`);
else
    console.log(`${str} not ends with 'Islam'`);