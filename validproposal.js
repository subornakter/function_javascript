/*function signature/sample */
function validProposal(person1, person2) {
  // You have to write your code here
  if (typeof person1 !== "object" || typeof person2 !== "object") {
    return "Invalid";
  }
  if (person1.gender == person2.gender) {
    return false;
  }
  if (Math.abs(person1.age - person2.age) > 7) {
    return false;
  } else {
    return true;
  }
}
let result = validProposal({ name: "mitu", gender: "male", age: 32 }, "Mizan");
console.log(result);
