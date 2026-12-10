let balance = 1000;
function withdrawMoney(amount){
    if (amount > balance){
        return "Not enough money";
    }
    else {
        balance = balance - amount;
        return "You have withdrawn " + amount + ". Your new balance is " + balance;
    }
}

//Nacin_1:
console.log(withdrawMoney(400));
console.log(withdrawMoney(1200));

//Nacin_2:
let money = prompt("How much money do you want to withdraw?");
let amount = Number(money);
console.log(withdrawMoney(amount));