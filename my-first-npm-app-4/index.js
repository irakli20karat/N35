const validator = require('validator');
const colors = require('colors');

let email = "test@gmail.com";
let url = "wrong-link";
let phone = "555-123-456";

console.log(email, (validator.isEmail(email)) ? "Valid Email".green : "Invalid Email".red);
console.log(url, (validator.isURL(url)) ? "Valid URL".green : "Invalid URL".red);
console.log(phone, (validator.isMobilePhone(phone)) ? "Valid Phone Number".green : "Invalid Phone Number".red);