let random = 19;
let inp = Number(prompt("Enter number"));
if(inp === random){
    console.log("OMG!! You cracked it in first time.");
} else {
    let count = 1;
    while (inp != random) {
        inp = Number(prompt("Wrong Gess! Enter another number"));
        count++;
    }
    console.log(`Hell yeahh!! you have cracked the number ${random} in ${count} times.`);
}
//loops are same as c