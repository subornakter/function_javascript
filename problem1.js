function sum(num1,num2){
    let result=num1 + num2;
    // console.log(result);
    return result;
}
// sum(5,10);
function multiply(num1,num2){
    let result=num1 * num2;
    return result;
    // console.log(result);
}
// multiply(5,10);
let a=4;
let b=5;
let result=sum(a,b) + multiply(a,b);
console.log(result);