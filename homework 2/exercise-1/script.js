let moneyInput = prompt("How much money do you have?");
let money = Number(moneyInput);
if (moneyInput === null) {
    console.log("Cancelled!");
}
else if (isNaN(money) || money < 0) {
    console.log("Enter a valid amount of money.");
}
else if (money <= 5) {
    console.log("You don't have enough money!");
}
else if (money < 10) {
    console.log("You have enough money for coffee!");
}
else if (money <= 20) {
    console.log("You can buy something to eat!");
}
else if (money <= 35) {
    console.log("You can buy coffee and pizza!");
}
else {
    console.log("You can buy anything you want!");
}
