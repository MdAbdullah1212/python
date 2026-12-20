console.log("hello from javascript");

const term = "variable";
console.log(`today ${term}`);

let learned = false;
let defination = null;
console.log(learned, defination);

if(learned){
    console.log("Already learned")
}else{
    console.log("Still learning")
}

if(term === "variable" && !learned){
    console.log("Time to learned variable")
}

const tags = ['python', 'basics']
tags.push('api');
console.log(tags.length)
console.log(tags.includes("api"))