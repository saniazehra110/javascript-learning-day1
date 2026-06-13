var x;        // declare 
x = "Minha";       // Initialization / assign  ---- = --> Assignment operator
console.log(x);      // output:  Minha

x = "Inaya";         //  reassign 
//console.log(x);    // output: Inaya

var y;
console.log(y);    // output: undefined     

///////////// Task
/*
var username = "Miral" ;
var city = "karachi";
var age = 10;

console.log(username);
console.log(city);
console.log(age);
*/
var username = prompt("Enter your name");
var city = prompt("Enter your city");
var age = prompt("Enter your age");
var course = prompt("Enter your course name")

console.log(username);
console.log(city);
console.log(age);
console.log(course);

alert(username + " is " + age + " years old ");
alert(username + " lives in " + city);
alert(username + " is learning " + course );