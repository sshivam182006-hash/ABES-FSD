// let arr =[1,2,3,];
// arr.sayHello = ()=>{
//     console.log("hello!, i am arr")
// }
// let user = prompt("Enter Username");
// let age = prompt("Enter age");
// alert(`${user} is ${age} year old`);


// let quater = 2;
// switch (quater) {
//     case 1:
//         console.log("January,Feburary,March");
//         break;
//     case 2:
//         console.log("April,May,June");
//         break;
//     case 3:
//         console.log("July,August,September");
//         break;
//     case 4:
//         console.log("October,November,December");
//         break;
//     default:
//         console.log("This quater does not exist")
// }

// let str = "aolden";
// if((str[0]=='A'|| str[0]=='a') && str.length > 5){
//     console.log("Its's Golden String");
// }else{
//     console.log("It's Not Golden")
// }

// let a = 4;
// let b = 9;
// let c = 6;
// if(a>b){
//     if(a>c){
//         console.log("a is the largest");
//     }else{
//         console.log("c is the largest");
//     }
// }else{
//     if(b>c){
//         console.log("b is the largest");
//     }else{
//         console.log("c is the largest")
//     }
// }

// let num1 = 32;
// let num2 = 3432;

// if((num1 % 10 == 2) && (num2 % 10 == 2)){
//     console.log("Both have the same last digit");
// }else{
//     console.log("No both do not have the same last digit");
// }

// let str = "ILoveCoding";
// str.replace("Love","do");

// for(let i = 1; i>=0; i++){
//     console.log(i);
// }
// let n = prompt("enter the n");
// n = parseInt(n);
// for(let i = n; i <= n*10; i+=n){
//     console.log(i);
// };

// for(let i=1; i<=3; i++){
//     console.log(`for outer loop ${i}`)
//     for(let j=1; j<=3; j++){
//         console.log(j);
//     }
// }

// let i=1;
// while(i<=50){
//     console.log(i++);
    
// }

// const favMovie = "avatar";
// let guess = prompt("Lets see what you guessed");
// while((guess != favMovie)){
//     if(guess = "quit"){
//         console.log("You Quit");
//     }
//     guess = prompt("You haven't guessed right try again");
// }
// if(guess == favMovie){
//     console.log("congrats");
// }

// let fruits = ["mango","banana","litchi","orange","apple"];
// fruits.push("pineapple")
// for(let i= fruits.length-1;i>= 0;i--){
// console.log(i,fruits[i]);
// }

// let heroes = [["ironman","spiderman","thor"],["superman","wonderman","flash"]];
// for(let i=0; i< heroes.length; i++){
//     console.log(i,heroes[i],heroes[i].length);
//     for(let j =0;j<heroes[i].length;j++){
//         console.log(`j = ${j},${heroes[i][j]}`)
//     }
// }

// let student = [["aman",95],["someone",94.4],["karan",100]];
// for(let i=0; i<student.length;i++){
//     console.log(`info of student #${i+1}`);
//     for(let j =0; j<student[i].length; j++){
//         console.log(student[i][j]);
//     }
// }
// let fruits = ["mango","banana","apple","pineapple","avacardo"];
// for(fruit of fruits){
//     console.log(fruit);
// }

// let heroes = [['ironman','spiderman','thor'],['superman','wonderman','flash']];
// for(list of heroes){
//     for(hero of list){
//         console.log(hero);
//     }
// }

// let todo = [];
// let req = prompt("please enter your requests");
// while(true){
//     if(req == "quit"){
//         console.log("quitting app");
//         break;
//     }
//     if(req=="list"){
//         for(let i=0;i<todo.length;i++){
//             console.log("i,todo[i]")
//         }
//     }else if(req =="add"){
//         let task = prompt("please enter the task you want to add");
//         todo.push(task);
//         console.log("task added");
//     }else if(req == "delete"){
//         let idx = prompt("please enter the task index");
//         todo.splice(idx,1);
//         console.log("task deleted");
//     }else{
//         console.log("wrong request");
//     }
//     req = prompt("please enter your request");
// }


// function sumN(n){
//     let sum = 0;
//     for(let i=1;i<=n;i++){
//         sum=sum + i;
//     }
//     return sum;
// }

// console.log(sumN(10));

// let s = "something";
// let y = "nothing";
// let z = "iphone";

// let u = s+y+z;
// console.log(u);
let arr = ["iphone","nothing","something"];
let sumS ="";
for(let i = 0;i<arr.length;i++){
    
    sumS = sumS+arr[i];
}
console.log(sumS);

