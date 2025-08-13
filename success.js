/*function signature/sample */
function willSuccess(marks) {
  // You have to write your code here
  if (!Array.isArray(marks)) {
    return "Invalid";
  }
  let pass = 0;
  let fail = 0;
  for (let num of marks) {
    if (typeof num !== "number") {
      return "Invalid";
    }

    if (num >= 50) {
      pass++;
    } else {
      fail++;
    }
  }
  if (pass > fail) {
    return true;
  } else {
    return false;
  }
}
let res = willSuccess([90, 99, 87, 48, 34, 49]);
console.log(res);
