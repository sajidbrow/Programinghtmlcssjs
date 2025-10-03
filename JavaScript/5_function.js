//?: Function in javaScript:.

//?: In javaScript, a function is ablock of reusable code that perform a specific task or set if task. Function are used to organized code into modular and manageble pieces, promotwe code reuse and make progrsm more readable.

//: 3 students at a same time wants to find the sum of two numbers.

//1st student

// var a=5,b=10;
// var sum = a+b;
// console.log(sum);

// //2ndst student

// var a=15,b=15;
// var sum1 = a+b;
// console.log(sum1);

// //3rdst student

// var a=15,b=25;
// var sum2 = a+b;
// console.log(sum2);

//let's make a reusable code.

// function sum (a,b){
// return a + b;
// } 

// console.log(sum(5,5));
// console.log(sum(15,15));
// console.log(sum(15,25));


//? Function  Declaration:

//?: Declare a function using the function keyword, followed by thr function name parameters(if any), and the function body.
//?: The step defines the function and specified what code should be excuted when the function is called.

// function greet(){
//     console.log("Welcome to java Script programin language");
// }
// greet();

//?: FUnction Invocation (Calling a function);

//?: After declaration a function, you can invoke or call it by using its name followed by parentheses.
//?: If the function has parametrs, provided values(arguments) for those parameters inside the parentheses.

//?: How to call a function
// greet();

//?: Prectice time.
//: 1. Wirte a function tofind the sum of two numbers.

//: todo "1st declare the function & then call it". In javaScript, it's good prectice to declare (define) your functions before call them. This ensure that the function is available for use when you try to call it.

// // function Definition
// function sum(){
//     var a= 5, b=20;
//     console.log(a+b);
// }
// //Calling the function.
// sum();

///: Function Parameters:.............

// function greet(parameter1,parameter2,...){
//     console.log("Best js course");
// }
// greet(argument1,argument2,...);

//: Function Argument:................
//? A function nargument is a value that you provide when you call a function. Arguments are passed into a function to fill the parameters define in the function declaration.

//? Syntax:
//? functionName(arguments);

//: Prectice time...............
//? Let's say we want to greet students with one same line
//!: Write a javaScript Program that defines a function called greet to welcome individual to the thapa technical js course. The function should take a name parameters and output the message "Hello [name], Welcome to thapa technical js course". Call the function twice, once with the arguments "vinode" and once the argument "ram".
// function greet(name){
//     console.log("Hello " + name + ", Welcome to thapa Technical js course");
// }
// greet("Vinod");
// greet("Sajid");

//1. Write a function to find the sum of two number with parameters.
//  function sum(a,b){
//     console.log(a+b);
// }
// //Calling the function.
// sum(5,10);
// sum(40,30);

//?: Function expressions..........

//: Function expression is a way to define a function as part of an expression. IT can be either named or anonymous. If it's named, it becomes a named function expression.
//Example........

// var result =  function sum(a,b){
//     console.log(a+b);
// }
// result(10,15);

//*: Anonymous Function.

//? An anonymous function is a without a name. It can be created using either a function expression or a function declaration without a specified name.
//Exapmle Anonymous function : There is no name any function are called anonymos function.
// var result =  function(a,b){
//     console.log(a+b);
// }
// result(10,15);

