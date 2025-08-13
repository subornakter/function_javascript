/*function signature/sample */
function cashOut( money ) {
// You have to write your code here
if(money<0 || typeof money !== "number") {
    return "Invalid";
}
let result=money *( 1.75/100);
let fixedResult = result.toFixed(4);
let finalResult = parseFloat(fixedResult);
return finalResult;
}
let res = cashOut(999 );
console.log(res); 