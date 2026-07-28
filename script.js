function greet(name){
    return ("hello "+name);

}
console.log(greet("baidik"))

const area=(length,breadth)=>{
    return(length*breadth);
}
console.log(area(10,5)); 
function greet(name){
    //console.log("Calculating greeting...",name)
    return "Hello," + name + "!"
}
console.log(greet("Baidik"))

// const percentage=(marks,totalMarks)=>{ //for multi line expression
//     console.log("Calculating percentage...")
//     return (marks/totalMarks)*100
// }
const percentage=(marks,totalMarks)=>marks/totalMarks*100; //for single line expression(limitation)

console.log(percentage(45,50))
const calculateArea=function(length,width){
    return length*width;
}

console.log(calculateArea(5,10));

//Callback function
function processorUserInput(callback){
    const name = "Baidik";
    return callback(name);
}
console.log(processorUserInput(greet));

function repeat(n,callback){  //n --> repeating times, a callback function
    for(let i = 0; i < n ;i++){
        callback(i);//argument is going as a function
    }
}

repeat(5,(n)=>console.log("Repeating...",n));//inland function
repeat(10,(n)=>console.log("squaring.....",n*n));