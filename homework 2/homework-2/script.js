let yearInput = prompt("Enter your birth year:");
let year = Number(yearInput);
if (yearInput === null){
    console.log ("Cancelled.")
}
else if (isNaN(year)|| year <= 0 ){
     console.log("Enter a valid year.");
}
else{
let zodiacNumber = (year-4)%12;
if  (zodiacNumber === 0){
    console.log("Your Chinese zodiac sign is Rat.");
}
else if (zodiacNumber === 1){
    console.log("Your Chinese zodiac sign is Ox.");
}
else if (zodiacNumber === 2){
    console.log("Your Chinese zodiac sign is Tiger.");
}
else if (zodiacNumber === 3){
    console.log("Your Chinese zodiac sign is Rabbit.");
}
else if (zodiacNumber === 4){
    console.log("Your Chinese zodiac sign is Dragon.");
}
else if (zodiacNumber === 5){
    console.log("Your Chinese zodiac sign is Snake.");
}
else if (zodiacNumber === 6){
    console.log("Your Chinese zodiac sign is Horse.");
}
else if (zodiacNumber === 7){
    console.log("Your Chinese zodiac sign is Goat.");
}
else if (zodiacNumber === 8){
    console.log("Your Chinese zodiac sign is Monkey.");
}
else if (zodiacNumber === 9){
    console.log("Your Chinese zodiac sign is Rooster.");
}
else if (zodiacNumber === 10){
    console.log("Your Chinese zodiac sign is Dog.");
}
else if (zodiacNumber === 11){
    console.log("Your Chinese zodiac sign is Pig.");
}       
}