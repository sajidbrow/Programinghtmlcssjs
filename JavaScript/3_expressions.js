//?Expressions And Operators Section....
//? 1st we will see what is expression means and also ehat is operand and operator in my expression..

//? Type of Operators in javaScripts.......

//Assignment Operators
//Arithmetic Operators
//In Arithmetic we increment and decrement operator
//Comparision Operators
//Logical Operators
//Conditional (ternary) Operators

//?Assignment Operators in programin are symbols use to assign values to variables. They take the value on the right side if the operator  and  assign it to the variable on the left side
//Example:
//var myNumber = 15;


//Arithmetic Operators in programing perform basic mathametical operations on variables or values. They include Additin, Substraction, Multiplication,Division and Module.

//?Addition(+):add two value or variables.
//Example:
// var x = 105;
// var y = 20;
// var sum = x + y;
// console.log(sum);
// var sub = x - y;
// console.log(sub);
// var mult = x * y;
// console.log(mult);
// var div = x / y;
// console.log(div);
// var mod = x % y;
// console.log(mod);

//?one string divide by any number the output = NaN (not aa number)

// var result = "Hello" /2;
// console.log(result);

// var results = 0.1 + 0.2;
// console.log(results.toFixed(2));

// var result = 55 * "hello";
// console.log(result);

//*3 String Operators

//? There are a few way to concatination string in java Script . The most common way is to use the + operator . for Example  to concatinatie the String "Hello" And "World", you would use the  following code:

// var str1 = "Hello ";
// var str2 = "World";
// var str3 = str1 + str2;
// console.log(str3 + " ");

//? Comparison Oprators...

//? Equal to (==): Check if two value are equql without performing type coercion

// console.log(5=="5");
// console.log(5==5);
// console.log(5==20);

//Identical stric Equal (===)\
//? Checks if two values are equal without performing type coercion.
//Note: value ke sath data type bhi cheks karne ke liye use hota hai

// console.log(5===5);
// console.log(5==="5");
// console.log(5===29);

//? Not Equal to (!=):..
//:Checks if two value or not equal, performing type coercion if necessary.

// console.log(5!=5);
// console.log(5!=10);

//? Greater Than (>):
//? Check if the value on the left is reater than the vslue of right side,..

// console.log(5>4);
// console.log(5>19);
// console.log(5>"sajid");

//? Less Than (<);
//: Checks if the value on the left is kess thsn the value of the right side.

// console.log(10<6);
// console.log(10<20); 

//? Greater Than Or Equal to (>=):
// Checks if the value on the left is greater than or equal to the value of right side.

// console.log(10>=10);
// console.log(10>=9);

//? Less Than Or Equal to (>=):
// Checks if the value on the left is less than or equal to the value of right side.

// console.log(10<=10);
// console.log(10<=2);

//* 5: Logical Operators in javaScripts..
//? There are  three main logical operators: && (ligic AND), || (Logic OR), and ! (Logic NOT).

// Logical AND (&&) - Returns true  if both operands are true, otherwise , it retur  false.

// var x = 5;
// var y= 20;
// console.log(x>0 && y>0);
// console.log(x>0 && y<10);

//? Logical OR (||)- returns true if at least one of the oprands is true otherwise false

// var a = 20;
// var b = 0;
// console.log(a>10 || b>10);
// console.log(a<10 || b>10);

//? LOgical NOT (!)- Returns true if the Oprands is false, nd  false if the oprands is true..

// var isOpen = false;
// console.log(isOpen);
// console.log(!isOpen);

//?6 Condition (ternary) Operator......

//?: Syntax: Condition ? ExpresitionIfTrue : ExpresitionIfTrue;.

//: Write a program to check if the condition isEligibleforDrive or Not?..
// age must be equal to or greater then 18.

// let age = 25;
// let result = age>= 18 ? "He is eligible for drive" : "He is not eligible for drive";
// console.log(result);

//?Q: let say you have a variablr=e score representing a student's exam score. If the score is greater then or equal to 60, the students passes; otherwise , they fail use the condition (Tarnery) operator to determine the result and store it in a variable called result . log the resultr to the console ?


// let score = 60;
// let result = score >= 60 ? "Pass" : "fail";
// console.log(result);

// console.log("5" - 3);
// console.log(2 < 12 < 5); //true value = 1,false value =0; 
// console.log("20" + 10 + 10);


//Use fo var keworsds.....
// local variable.........
//  var str = "Hello";
// {
//   console.log(str);
// }

// // globle variable........

// {
//   var num = 200; 
// }
// console.log(num);

// Use for let keywords...
// local variable.........
//  let str = "Hello";
// {
//   console.log(str);
// }

// globle variable........
// {
//   let num = 200;
  
// }
// console.log(num);

/// constant keyworeds......

// const pi = 3.14;
// console.log(pi);




