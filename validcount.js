/*function signature/sample */
function validContact(contact) {
  // You have to write your code here
  if (typeof contact !== "string") {
    return "Invalid";
  }
  if (
    contact.length == 11 &&
    contact[0] == "0" &&
    contact[1] == "1" &&
    contact.includes(" ") !== true
  ) {
    return true;
  } else {
    return false;
  }
}
let result = validContact(["01987654321"]);
console.log(result);
