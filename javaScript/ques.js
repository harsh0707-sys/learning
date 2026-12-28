//ques-1
function add(a,b){
    sum=a+b;
    return sum;
}
 let result = add(1,2);
 console.log(result);


 //ques-2

 function greeting(name="guest"){
      console.log(`hi ${name}`);
 }

greeting("harsh");


// ques-3
  
// way 1
function addUnlimited(...nums){
    let sum=0
    nums.forEach(function(val){
        sum+=val;
        console.log(sum);
    })
}

addUnlimited(1,2,3,4,5);

//way 2
function addd(...numss){
    let sum1 = 0;
    for(let i = 0;i<numss.length;i++){
         sum1 = sum1 + numss[i];
    }
    console.log(sum1);
}
addd(1,2,3,4,5);

//way 3
function adddd(...numsss){
    let ans = numsss.reduce(function(sum3,val3){
             return sum3 + val3;
    },0)
     console.log(ans);
}
 adddd(1,2,3,4,5);


 //ques-4
 (function(){
      console.log("I run instantly")
 })();

 //ques-5

 function outer(){
    let a = 10;
    function inner(){
        console.log(a);
    }
    inner();
 }
outer();

//ques-6
let arr=["apple","guava","grapes","mango","banana"];
arr.push("pear");
arr.shift();

console.log(arr);

//ques-7;

let person = {
    name:"harsh",
    age:21,
    city:"saharanpur",
};
 
for(let key in person){
    console.log(key,":",person[key]);
}

//ques-8

setTimeout(function(){
    console.log("Time's Up!")
},2000);

//ques-9

function runTwice(fn){
     fn();
     fn();
}
  runTwice(function(){
    console.log("hello");
  });

//ques-10
function pure(a,b){
    console.log(a+b);
}

pure(1,2);
pure(1,2);

//ques-11

let global = 0;
function impure(a){
    global++;
    console.log(a+global);
}

impure(2);
impure(2);

//ques-12

function abcd ({name , age}){
     console.log(name , age);
}

abcd({
    name:"harsh",
    age:21,
});

//ques-13

let obj = {
    name:"harsh",
    fnc: function(){
        console.log(this);
    },
    fnc2: ()=>{
        console.log(this);//arrow function this ki value apne parent se leta hai aur abhi iska parent obj hai vo global space mai hai aur global space mey this ki value window hoti hai
    },
};

obj.fnc();
obj.fnc2();

//example
let obj1={
    name:"harsh",
    func:function(){
            let func2 =()=>{
                console.log(this);//here in arrow function this takes value from its parent func and func contains its object in its this so it returns obj

            };
            func2();
        
    },
};

obj1.func();


//exampl2
// Called directly, without any object before the dot.

// So JavaScript treats fnc2() as a standalone function call.
// - In a browser's non-strict mode, standalone normal function gets this = window.
// - In strict mode, it gets this = undefined.
// The key point: JavaScript does not automatically pass the parent's this to a nested normal function. Nesting doesn't determine this; the way you call the function determines it.
 let obj3 = {
    name:"harsh",
    fnc:function(){
        function fnc2 (){
            console.log(this);//here we again get window
        };
        fnc2();
    },
 };

 obj3.fnc();


 //ques-14

 let arrr =[1,2,3,4,5];

 let arrr2 = arrr.map(function(val){
    return (val*val);
 });

 console.log(arrr2);

 //ques-15

 let filter =[1,2,3,4,5,6,7,8,9,10];
 let newfilter = filter.filter(function(val){
     return val%2===0;
 });
 console.log(newfilter);

 //ques-16

 let salary =[1000,2000,3000];
 let total = salary.reduce(function(acc,val){
         return acc + val ;
 },0)

 console.log(total);

 //ques-17
 let names = ["harsh","vasu","rudra","dev","sony","samaira","rudra"];
 let anss = names.some(function(val){
     return val.length > 3;
 });
 console.log(anss);

 //ques-18

 let ansss = names.every(function(val){
    return val.length>3;

 });
 console.log(ansss);

//  ques-19
 let user = 
 {
    name: "harsh",
    age:21,
    email:"haha@test.com",
 };

 Object.freeze(user);//it will freeze the object and you will not change anything to object 
 // nah to value change kar sakte nah add kar skte

 user.name="harshita";

 console.log(user);

 //ques-20
 
 let user1 = 
 {
    name: "harsh",
    age:21,
    email:"haha@test.com",
    
 };

 Object.seal(user1);//isme value change to kar skte par value add ni kar skte
 user1.name = "harshit";
 console.log(user1);
 user1.admin="hahahah";

 //ques-22
 function repeat(fn, n) {
    for (let i = 1; i <= n; i++) {
        fn();
    }
}

function sayHello() {
    console.log("Hello Harsh!");
}

repeat(sayHello, 5);

//ques-23
function delayMessage(msg, time) {
    setTimeout(function () {
        console.log(msg);
    }, time);
}

delayMessage("Hello Harsh!", 2000);

//ques-24
function createUser(name) {
    return function (newName) {
        if (newName) {
            name = newName;
        }
        else {
            console.log(name);
        }
    };
}

let user = createUser("Harsh");

// View name
user();           // Harsh

// Update name
user("Rahul");

// View updated name
user();           // Rahul