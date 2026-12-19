let groceries = ["Milk", "Cookies", "Rusk", "Bread", "Crrosiants"]
alert("Products :\n" + groceries)
let allItems = []
let userInput = prompt("Select What you want to do\nAdd")

if (userInput === "add") {
    let selectitem1 = prompt("Enter item name")
    let selectitem2 = prompt("Enter item name")
    let selectitem3 = prompt("Enter item name")
    let selectitem4 = prompt("Enter item name")
    allItems.push(selectitem1)
    allItems.push(selectitem2)
    allItems.push(selectitem3)
    allItems.push(selectitem4)
    alert(allItems)
}

let userInput2 = prompt("Select What you want to do\nRemove")

if (userInput2 === "remove") {
    let itemToRemove = +prompt("Enter item index You want to remove");
    allItems.splice(itemToRemove, 1)
    alert(allItems)
}

else if (userInput2 == "") {
    alert("Thanks For Shopping")
}

else {
    alert('Something went wrong')
}


//Q1. Declare an empty array using JS literal notation to store student names in the future.

var students = [];

//Q2. Declare an empty array using JS object notation to store student names in the future.

var students = {};

//Q3. Declare and initialize a strings array.

var stringArray = ["Adeem", "Rayyan"]

//Q4. Declare and initialize a numbers array.

var numbersArray = [1, 2, 3];

//Q5. Declare and initialize a Boolean array.

var booleanArray = [true, false]

//Q6. Declare and initialize a mixed array containing different data types.

var mixArray = ["Adeem", 1, false]

/*Q8. Declare and initialize an array containing the available education qualifications in Pakistan, such as:
SSC, HSC, BCS, BS, BCOM, MS, M. Phil., PhD */

var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M.PHIL", "PHD"]

document.write("<h1> Qualifications </h1> <br>")

document.write("1) "+ qualifications[0] + "<br>")
document.write("2) "+ qualifications[1] + "<br>")
document.write("3) "+ qualifications[2] + "<br>")
document.write("4) "+ qualifications[3] + "<br>")
document.write("5) "+ qualifications[4] + "<br>")
document.write("6) "+ qualifications[5] + "<br>")
document.write("7) "+ qualifications[6] + "<br>")
document.write("8) "+ qualifications[7] + "<br>")

//Q8. Write a program to store 3 student names in an array. Take another array to store score of these three students. Assume that total marks are 500 for each student, display the scores and percentages of students like:

var students = ["Michael", "John", "Tony"];
var scores = [320, 230, 480];

var totalMarks = 500;

var Percentage_1 = (scores[0]/totalMarks*100)
var Percentage_2 = (scores[1]/totalMarks*100)
var Percentage_3 = (scores[2]/totalMarks*100)

document.write("Score of " +students[0] + " is " + scores[0] + " Percentage: " +Percentage_1+ "% <br>")
document.write("Score of " +students[1] + " is "  + scores[1] + " Percentage: " +Percentage_2+ "% <br>")
document.write("Score of " +students[2] + " is "  + scores[2] + " Percentage: " +Percentage_3+ "% <br>")

//Q9. Complete all tasks mentioned below

//a

var colors = ["Red", "Lavish", "Bronze"];
alert(colors)

//b

var user_input = prompt("What color you want to add at the begining");
colors.unshift(user_input);
alert(colors);

//c

var user_input2 = prompt("What color you want to add at the end");
colors.push(user_input2);
alert(colors);

//d

colors.unshift("orange")
colors.unshift("blue")
alert(colors)

//e

colors.shift(0)
alert(colors)

colors.pop(5)
alert(colors)

//f

var colorInput = +prompt("At which index you want to add a color");
var colorNAme = prompt("What color you want to add")

colors.splice(colorInput,0,colorNAme)
alert(colors)

//g

var colorInput_1 = +prompt("At which index you want to remove a color");
var colorNAme_1 = +prompt("how mnany color you want to remove")

colors.splice(colorInput_1,colorNAme_1)
alert(colors)

//10. Write a program to store student scores in an array and sort the array in ascending order using Array's sort() method.

var scoreOfStudents = [320, 230, 480, 120];
document.write("Scores Of Students: " + scoreOfStudents + "<br>")

scoreOfStudents.sort()
document.write("Ordered Scores Of Students: " + scoreOfStudents + "<br>")

//Q11.

var citiesNames = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar",]
document.write("Cities List : <br>")
document.write(citiesNames +"<br><br>")

var selectedCities = citiesNames.slice(2,4)
document.write("Selected cities list : <br>")
document.write(selectedCities + "<br>") 

//Q12.

var arr = ["This", " is ", " my ", " cat"];

document.write(arr.join(""));

//Q13.

var queue = [];

queue.push("Adi")
queue.push("Ali")
queue.push("Sarim")

document.write(queue + "<br>") 

queue.shift()
document.write(queue + "<br>") 
queue.shift()
document.write(queue + "<br>") 
queue.shift()
document.write(queue + "<br>") 

//Q14.

var values = []
values.push("Keyboard")
values.push("Mouse")
values.push( "Printer")
values.push("Monitor")

document.write(values + "<br>")

values.pop()
document.write(values + "<br>")
values.pop()
document.write(values + "<br>")
values.pop()
document.write(values + "<br>")
values.pop()
document.write(values + "<br>")

//Q15. Write a program to store phone manufacturers (Apple, Samsung, Motorola, Nokia, Sony & Haier) in an array.
//Display the following dropdown/select menu in your browser using document.write() method.

var PhoneMaufacturers = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"]

document.write("<select>")
document.write("<option>"+ PhoneMaufacturers[0] +"</option>")
document.write("<option>"+ PhoneMaufacturers[1] +"</option>")
document.write("<option>"+ PhoneMaufacturers[2] +"</option>")
document.write("<option>"+ PhoneMaufacturers[3] +"</option>")
document.write("<option>"+ PhoneMaufacturers[4] +"</option>")
document.write("<option>"+ PhoneMaufacturers[5] +"</option>")
document.write("</select>")




                //Chapter 17-20

//Q1. Declare and initialize an empty multidimensional array (array of arrays)

var arr = [[], [], []]

// Q2. Declare and initialize a multidimensional array
// representing the following matrix.

var arr = [
    [0, 1, 2, 3],
    [1, 0, 1, 2],
    [2, 3, 0, 1],
    [3, 2, 1, 0]
]

document.write(arr[0] + "<br>")
document.write(arr[1]+ "<br>")
document.write(arr[2]+ "<br>")
document.write(arr[3]+ "<br>")

// Q3. Write a program to print numeric counting from 1 to 10.

for(var i = 1; i<=10 ; i++){
    document.write(i  + "<br>")
}

// Q4. Write a program to print multiplication table of any
// number using for loop. Table number & length should be
// taken as an input from user.

var userNum = +prompt("Enter a number to show its multiplication tabel");
var Numlength = +prompt("Enter the length of multiplication tabel")

for(var num = 1 ; num <= Numlength ; num++){
    document.write(userNum + "x" + num + "=" + userNum*num + "<br>")
}

// Q5. Write a program to print items of the following array
// using for loop:
// fruits = ["apple", "banana", "mango", "orange", "strawberry"]

var fruits = ["Apple", "Banana", "Mango", "Orange", "Strawberry"];

for(var i = 0 ; i < fruits.length ; i++){
    console.log(fruits[i])
}

// Q6. Generate the following series in your browser.
// a. Counting: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15.
// b. Reverse counting: 10, 9, 8, 7, 6, 5, 4, 3, 2, 1.
// c. Even: 0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20.
// d. Odd: 1, 3, 5, 7, 9, 11, 13, 15, 17, 19.
// e. Series: 2k, 4k, 6k, 8k, 10k, 12k, 14k, 16k, 18k, 20k.

for(var i = 1; i <= 15; i++){
    document.write(i+",")
}

for(var i = 10; i >= 1; i--){
    document.write(i+",")
}

for(var i = 0; i <=20 ; i = i+2){
    document.write(i+",")
}

for(i = 1; i <20; i = i+2){
    document.write(i+",")
}

for(var i = 2; i <=20 ; i = i+2){
    document.write(i+"k,")
}

//Q7. Search in an Array

var arr = ["cake", "apple pie", "cookie", "chips", "patties"];

var userInput1 = prompt("Welcome to Blue Bakers. What do you want to order?");

var found = false;

for (var i = 0; i < arr.length; i++) {
    if (arr[i] === userInput1) {
        found = true;
        break;
    }
}

if (found === true) {
    console.log("We have that item!");
} 
else {
    console.log("Sorry, " + userInput1 + " is not available in our bakery.");
}

//Q8. Write a program to identify the largest number in the given array.

var a = [24,53,78,91,12]
var largest = a[0]

for(var i = 0 ; i < a.length ; i++){
    if(a[i] > largest){
        largest = a[i]
    }
   
}

alert(largest)

//Q9. Write a program to identify the smallest number in the given array.

var A = [24,53,78,91,12]
var smallest = A[0]

for(var i = 0 ; i < A.length ; i++){
    if(A[i] < smallest){
        smallest = A[i]
    }
}

alert(smallest)

//Q10.

for(var num = 5 ; num <= 100 ; num = num+5){
    console.log(num)
}





