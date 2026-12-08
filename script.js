// Task 20 : Nested for loops //


var firstNames = ["Ali", "Bilal"];
var lastNames = ["Raza", "Khan"];

for (var i = 0; i < firstNames.length; i++) {

    for (var j = 0; j < lastNames.length; j++) {

        console.log(firstNames[i] + " " + lastNames[j]);

    }

}


// Task 21 : Changing case //

var city = prompt("Enter your city name:");

var upperCase = city.toUpperCase();
var lowerCase = city.toLowerCase();

console.log("Uppercase: " + upperCase);
console.log("Lowercase: " + lowerCase);


// Task 22 : Measuring length and extracting parts // 

var word = "JavaScript";

var totalLength = word.length;
var firstFour = word.slice(0, 4);

console.log("Total Length: " + totalLength);
console.log("First Four Characters: " + firstFour);




// Task 23 : Finding segments //

var sentence = "I am learning JavaScript programming.";

var position = sentence.indexOf("JavaScript");

if (position !== -1) {
    console.log("JavaScript found at index: " + position);
}
else {
    console.log("Not found");
}






// Task 24 : Finding a character at a location //

var name = "Ayyan";

var firstCharacter = name.charAt(0);
var middleCharacter = name.charAt(Math.floor(name.length / 2));
var lastCharacter = name.charAt(name.length - 1);

console.log("First Character: " + firstCharacter);
console.log("Middle Character: " + middleCharacter);
console.log("Last Character: " + lastCharacter);



// Task 25 : Replacing characters //

var sentence = "This is a bad day. Bad weather too.";

var result1 = sentence.replace("bad", "good");
var result2 = sentence.replaceAll("bad", "good");

console.log("Using replace(): " + result1);
console.log("Using replaceAll(): " + result2);



// Mini-Assignment A : Text & Name Formatter //

var name = prompt("Enter your name:");

name = name.trim();

name = name.toLowerCase();

var words = name.split(" ");
var formattedName = "";

for (var i = 0; i < words.length; i++) {

    if (words[i] !== "") {

        formattedName += words[i].charAt(0).toUpperCase()
        + words[i].slice(1) + " ";

    }

}

formattedName = formattedName.trim();

var message = prompt("Enter a message:");

if (message.toLowerCase().indexOf("spam") !== -1) {

    message = message.replaceAll(/spam/gi, "***");

}

console.log("Name: " + formattedName);
console.log("Clean Message: " + message);




// Task 26 : Rounding numbers //

var num1 = 4.6;
var num2 = 4.2;
var num3 = -2.5;

console.log("Math.round(4.6): " + Math.round(num1));
console.log("Math.floor(4.6): " + Math.floor(num1));
console.log("Math.ceil(4.6): " + Math.ceil(num1));

console.log("Math.round(4.2): " + Math.round(num2));
console.log("Math.floor(4.2): " + Math.floor(num2));
console.log("Math.ceil(4.2): " + Math.ceil(num2));

console.log("Math.round(-2.5): " + Math.round(num3));
console.log("Math.floor(-2.5): " + Math.floor(num3));
console.log("Math.ceil(-2.5): " + Math.ceil(num3));




// Task 27 : Generating random numbers //

var dice = Math.floor(Math.random() * 6) + 1;

var token = Math.floor(Math.random() * 100) + 1;

console.log("Dice Number: " + dice);
console.log("Random Token: " + token);




// Task 28 : Converting strings to integers and decimals //

var value1 = "45";
var value2 = "19.99";

var integerValue = parseInt(value1);
var decimalValue = parseFloat(value2);

var result = integerValue + decimalValue;

console.log("Integer: " + integerValue);
console.log("Decimal: " + decimalValue);
console.log("Addition: " + result);



// Task 29 : Converting strings to numbers and numbers to strings //

var stringNumber = "120";

var numberValue = Number(stringNumber);

console.log("Value: " + numberValue);
console.log("Type: " + typeof numberValue);

var anotherNumber = 120;

var stringValue = anotherNumber.toString();

console.log("Value: " + stringValue);
console.log("Type: " + typeof stringValue);



// Task 30 : Controlling decimal length //

var bill = 123.45678;

var finalBill = bill.toFixed(2);

console.log("Original Bill: " + bill);
console.log("Final Bill: " + finalBill);

// Mini-Assignment B : Billing & Lucky Draw Helper //
var price = parseFloat(prompt("Enter item price:"));
var quantity = parseInt(prompt("Enter quantity:"));

var subtotal = price * quantity;

var discount = subtotal * 10 / 100;

var discountedPrice = subtotal - discount;

var tax = discountedPrice * 5 / 100;

var total = discountedPrice + tax;

var coupon = Math.floor(Math.random() * 10) + 1;

console.log("Subtotal: " + subtotal.toFixed(2));
console.log("Discount: " + discount.toFixed(2));
console.log("Tax: " + tax.toFixed(2));
console.log("Final Total: " + total.toFixed(2));
console.log("Lucky Coupon Number: " + coupon);


// Task 31 : Getting current date and time //
var currentDate = new Date();

console.log(currentDate);
alert(currentDate);


// Task 32 : Extracting parts of date and time //
var today = new Date();

var year = today.getFullYear();
var month = today.getMonth();
var day = today.getDay();
var hours = today.getHours();
var minutes = today.getMinutes();

console.log("Year: " + year);
console.log("Month Index: " + month);
console.log("Day of Week: " + day);
console.log("Hours: " + hours);
console.log("Minutes: " + minutes);

// Task 33 : Specifying a date and time //

var eventDate = new Date("December 25, 2026");

var currentDate = new Date();

var difference = eventDate.getTime() - currentDate.getTime();

console.log("Event Date: " + eventDate);
console.log("Difference in Milliseconds: " + difference);


// Task 34 : Changing elements of a date and time //

var myDate = new Date();

console.log("Original Date: " + myDate);

myDate.setFullYear(2027);
myDate.setMonth(5);
myDate.setDate(15);

console.log("Updated Date: " + myDate);


// Mini-Assignment C : Event Reminder Date Builder //

var month = parseInt(prompt("Enter month (1-12):"));
var day = parseInt(prompt("Enter day:"));

var today = new Date();

var year = today.getFullYear();

var eventDate = new Date(year, month - 1, day);

var formattedMonth = (eventDate.getMonth() + 1).toString();
var formattedDay = eventDate.getDate().toString();

if (formattedMonth.length < 2) {
    formattedMonth = "0" + formattedMonth;
}

if (formattedDay.length < 2) {
    formattedDay = "0" + formattedDay;
}

var formattedDate = eventDate.getFullYear() + "-"
+ formattedMonth + "-" + formattedDay;

console.log("Event Date: " + formattedDate);


// Task 35 : Basic functions //

function greetStudent() {

    alert("Welcome to JavaScript Learning!");

}

greetStudent();



// Task 36 : Passing data to functions //

function calculateArea(width, height) {

    var area = width * height;

    console.log("Area: " + area);

}

calculateArea(10, 5);


// Task 37 : Returning data from functions //

function applyDiscount(price, discountPercent) {

    var discount = price * discountPercent / 100;

    var finalPrice = price - discount;

    return finalPrice;

}

var result = applyDiscount(1000, 20);

console.log("Final Price: " + result);


// Task 38 : Local vs. global variables //

var globalVariable = "I am Global";

function testScope() {

    var localVariable = "I am Local";

    console.log(globalVariable);
    console.log(localVariable);

}

testScope();

console.log(globalVariable);



// Task 39 : Starting switch statements //

var day = parseInt(prompt("Enter day number (1-7):"));

switch (day) {

    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday");
        break;

    case 3:
        console.log("Wednesday");
        break;

    case 4:
        console.log("Thursday");
        break;

    case 5:
        console.log("Friday");
        break;

    case 6:
        console.log("Saturday");
        break;

    case 7:
        console.log("Sunday");
        break;

}


// Task 40 : Completing switch statements //

var grade = prompt("Enter your grade (A, B, C):");

switch (grade.toUpperCase()) {

    case "A":
        console.log("Excellent!");
        break;

    case "B":
        console.log("Very Good!");
        break;

    case "C":
        console.log("Good!");
        break;

    default:
        console.log("Invalid Grade!");

}


// Mini-Assignment D : Student Result & Grading Utility //

function calculateTotal(marks1, marks2, marks3) {

    var total = marks1 + marks2 + marks3;

    return total;

}

function calculatePercentage(totalMarks) {

    var percentage = (totalMarks / 300) * 100;

    return percentage;

}

var marks1 = Number(prompt("Enter marks for Subject 1:"));
var marks2 = Number(prompt("Enter marks for Subject 2:"));
var marks3 = Number(prompt("Enter marks for Subject 3:"));

var total = calculateTotal(marks1, marks2, marks3);

var percentage = calculatePercentage(total);

console.log("Total Marks: " + total + "/300");

console.log("Percentage: " + percentage.toFixed(2) + "%");

var grade;

if (percentage >= 80) {
    grade = "A";
}
else if (percentage >= 70) {
    grade = "B";
}
else if (percentage >= 60) {
    grade = "C";
}
else if (percentage >= 50) {
    grade = "D";
}
else {
    grade = "F";
}

switch (grade) {

    case "A":
        console.log("Grade: A - Excellent!");
        break;

    case "B":
        console.log("Grade: B - Very Good!");
        break;

    case "C":
        console.log("Grade: C - Good!");
        break;

    case "D":
        console.log("Grade: D - Needs Improvement!");
        break;

    case "F":
        console.log("Grade: F - Failed!");
        break;

    default:
        console.log("Invalid Result!");

}
