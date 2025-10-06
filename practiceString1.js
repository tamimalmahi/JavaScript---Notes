let name = prompt("Enter a username [Without Spaces]");
let length = name.length;
let blankSpace = 0;

for(i = 0; i < length; i++){
    if (name[i] == " ") {
        blankSpace = blankSpace + 1;
    }
}
if(blankSpace == 0){
console.log("@" + name + length);
} else{
    console.log("Please Enter a valid username!!");
}