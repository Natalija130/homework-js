let numberOfPhones = 30;
let pricePerPhone = 119.95;
let taxRate = 0.05;

let totalPrice = numberOfPhones * pricePerPhone;
let tax = totalPrice * taxRate;
let finalPrice = totalPrice + tax;

console.log("Total price: $" + totalPrice);
console.log("Tax: $" + tax);
console.log("Final price: $" + finalPrice);

