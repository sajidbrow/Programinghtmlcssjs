//?: If Statement...........

//? If Else: The if....else statement execute a statement if a specified condition is truthy. if the conditons is false . another statement in the optional else clause will be excuted.

//? SYntax

// if (condition) {
// code be excuted if the condition is true .
// else {
//    code be excuted if the conditions is faalse    
//    }

//Example 

// var temperature = 10;
// if (temperature>20){
//     console.log("It is  a hot");
// }
// else{
//     console.log("It is a cold");  
// }

//? Interview Questions...
//? If the person is 18 year or older, a citizen and registered to vote, display a message saying  the are eligible to vote
//? If the person is yonger than 18 , not a citizen, or not a register to vote , display a message saying they are not eligible to vote.
//? If the person is 18nor olde but not a citizen , display a message saying they are not eligible dur=e to cirtizenship status0.
//? If the person is 18 or older, a citizen, but not register to vote , display A MESSAGE SAYING the are not eligible due to registration staus.

//? Assume the user's age, citizenship status, and registration status as input

// let userAge = 19;
// let isCitizen = true;
// let isRegistration = true;
// if(userAge>=18){
//   if(isCitizen){
//     if(isRegistration){
//       console.log("You are eligible to vote")
//     }else
//         console.log("You are not eligibe due to registration status");
//   }else{
//     console.log("You are not eligible due to citizenship status");
//   }
// }else{
//     console.log("You are not eligible for vote");
// }

// ? Write a program to check if number is even or odd..

// var number = 13;// parseInt(prompt("Enter a number"));
// if(number%2==0){
//     console.log("The number is even  number")
// }else{
//     console.log("The number is odd number")
// }

//? Wrie a program to check if the number is positive , negative and 0;

// var num = parseInt(prompt("Enter a number "));
// if(num>0){
//     console.log("The number is positive");

// }else if(num<0){
//     console.log("The number is negative")
// }else{
//     console.log("The number is zero number")
// }

//?2. write a program to chech=k if number is proime.

// var num = 12;
// var isPrime = true;
// for (var i = 2; i<num ; i++){
//     if(num%i==0){
//         isPrime = false;
//         break;
//     }
// }
// if(isPrime==true){
//     console.log("Number is prime");
// }else{
//     console.log("Number is not prime");
// }

//# Generating a time table :
//: Example 3: Generating a time table of 5 with a for loop;

// for(var num = 1; num<=10; num++ ){
//     console.log("5 * "+ num + " = " + 5*num);

// }

//?: Switch Statement.........

//>? Switch Statment: The swithc statement is used to perform different action based on different condition../

//? Syntax..
// Switch(exprecton){
// case value1:
//   // code be excuted if expression === value1
// break;
// case value2:
//  //code be excuted if expression === value2
// break;
//  // more case can be added as needed
//  default:
//   // code  to be excuted if none of the case match
//   }

//? todo let's see the example
//! Explain how the switch statement works and what will be the output when the variable day is set yo different values.

// var day = prompt("Enter a day");

// switch(day){
//     case "Monday":
//         console.log("today is Monday");
//         break;
//     case "Friday":
//         console.log("Let's have party today");
//         break;
//     case "Sunday":
//         console.log("Let's go to movie");
//         break;
//     default :
//          console.log("no condition match");
//          break;
// }

//? Write a javaScript switch Statement that takes a variable areaOfShape representing different shapes and based on its value calculate and logs the area of the corresponding shape . consider three shapes: rectangle , circle and square For rectangle, use variables a and b as the side  for Circle use a variable r as the radius and for Square use variable a as the side length. if the provided shape is not recognized log a massage saying Sorry the shape is not available, Test your switch statement with areaOf shape set to Square and sides a and b 5 and 10, respectively. Ensure that the correct area(25 in the case) is logged to the  console..

// var areaOfShape = "rectangle";
// var a = 5;
// var b= 10; 
// var result;
// switch(areaOfShape){
//     case "square": 
//     result = a*a;
//     console.log(result);
//     break;

//     case "rectangle":
//     result = 2*(a+b);
//     console.log(result); 
//     break;  
    
//     case "circle":
//         var r= 2;
//         result = 3.142 * (r*r);
//         console.log(result);
//         break;

//         default:
//             console.log("No shape match");
//             break;
//         }


//? : While loop.  

//? While loop : A while loop in javaScript is a control structure  that repetedly executes a block of code as long as a specified condition remains true. The loop continues iteratiing while the condition is true , and it terminates when the condition become false.
//   Syntax:

// while(condition){
//     // code to be executed as long as condition is true.
// }

///* Simple while loop to count from 1 to 10.
// var i = 1;
// while(i<=10){
//     console.log(i);
//     i++;
// }

// practice
//? Let's creat a table of 5.
//  var num = 1;
//  var table = 5;
//  while(num<=10){
//      console.log("5 * " + num + " = " + table*num)
//      num++;
//  }

//? Do while loop .
// : Do while loop : a do while loop in javaScript is similar to while loop , but it gaurantees that the loopm body will be excuted at least  once  before cheching the loop condition. the loop continues to excute while the specified condition is true and it terminates when the condition becomes false.

//?: Syntax. 
// var i=0;
// do{
//      // code to  be excuted at least once times
//     i++;
// }while(condition);

//? Simple Example for do while loop;

// var i = 1;
// do{
//     console.log(i);
//     i++;
// }while(i<=10)




//: For loop:
//? For loop: A for loop in javaScript is a control flow statement that allows you to repetedly excute a block of code specified number of times.. It's particulary useful when you know the excat number of iterations needed.

// : Syntax: 
// for(initialization; condition; iteration){
//    code to be excuted in each iteration
// }

//Simple example of for loop.

// for (var i =1; i<=10; i++){
//     console.log(i);
// }

//Example:
// var sum = 0;
// for(var num= 1; num<=10; num++){
//     var sum = sum + num; 
//      console.log(sum);
 
// }
//  console.log("Total sum: "+sum);

//Exaple 1: Program to check if a year is leap year:
//if year is divisible by 4 and not divisible by 100:
//if a year is divisible by 400:
// then it is a leap year otherwise it is not a leap year.

//  Drawing Patterns with Asterisks:\

// for (var i= 1; i<=5; i++){
//     var pattern = "";
//     for(var j = 5; j>=i; j--){
//      pattern = pattern + " * ";   
//     }
//     console.log(pattern);
// }

// Find the second largest number

// let a = 1233;
// let b = 250;
// let c = 25;

// if(a>b && a<c || a<b && a>c){
//     console.log(a);
// }else if(b>a && b<c || b<a && b>c){
//     console.log(b)
// }else{
//     console.log(c);
// }

//Find thr product value is +v, -V, zero

// let a=-3,b=7,c=0
// let product= a*b*c;
// if(product>0){
//     console.log("product is positive: "+product);
// }else if(product<0){
//     console.log("product is negative: "+product);
// }else{
//     console.log("product is Zero: "+product);
// }

//print reverse order of input.

// let a=0,b=-1,c=4;

// if(a<=b && a<=c){
//     if(b<=c){
//         console.log(a+","+b+","+c);
//     }else{
//         console.log(a+","+c+","+b);
//     }
// }else if(b<=a && b<=c){
//     if(a<=c){
//         console.log(b+","+a+","+c)
//     }else{
//         console.log(b+","+c+","+a)
//     }
// }else{
//     if(a<=b){
//         console.log(c+","+a+","+b)
//     }else{
//         console.log(c+","+b+","+a)
//     }
// }

// let a=1,b=-1,c=4;

// if(a>b && b<c){
//     console.log(c+","+b+","+a)
// }

// A student marks are given print the grade base or marks.

// let marks = 75;

// if(marks>=90 && marks<=100){
//     console.log(marks+" -Grade-A");

// }else if (marks>=75 && marks<=89){
//     console.log(marks+ " -Grade-B");
// }else if (marks>=50 && marks<=74){
//     console.log(marks+ " -Grade-C")
// }else{
//     console.log(marks+ " -Fail")
// }

//Take three side of trangle.Check the tranglr is valid(sum of two side > thired side)

// let a=2,b=5,c=6;

// if(a+b>c && b+c>a && c+a>b){
//     console.log("Trangle is valid");
// }else{
//     console.log("Trangle is not valid")
// }

//? Check Positive negative unmber  using ternary operator.
// let number = -12;
// let checkNumber= (number>0)? "this is a positive" : "This is negative";
// console.log(checkNumber);

//? check even odd number using ternary oprator.
// let num = 6;
// let checknum = (num%2==0)? "Number is even":"Number is odd";
// console.log(checknum)

//? If amount is divisible by 100-> "allow withdrawal"
//? Else-> print "Invalid denomination" - using ternary oprator.
// let amount = 2000;
// let div= (amount%100==0)? "allow withdraw": "Invaild denomination";
// console.log(div);

//? Write a program that asks user's aage  and gender and check if they are eligible for marriage(M>=,F>=18).
