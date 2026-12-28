// // function declaration
// function abcd (){
//     console.log("abcd")
// }
// abcd();

// // fucntion expression
//  let abc = function(){
//     console.log("abc")
//  }

//  abc();

// //  fat arrow function

// let ab = ()=>{
//     console.log("arrow");
// }
// ab();


//parametric function
function dance (v1){
     console.log(`${v1} naach raha hai!!`);
}

dance("horse");
dance("donkey");
dance("harsh");



function add(a,b){
    console.log(a+b);
}

add(1,2);
add(10,30);

//default parameters
function add(a=0,b=0){
    console.log(a+b);
}

add();

//jab arguments kai saare ho to humein utne hi parameter banaane padege, issey bachne ke liye , hum rest ka use karte hai"..." agar "..." function ke parameter space mein lage to vo rest operator hai and agar vo arrays and objects mein lage to wo spread operator hai
//rest parameter
function abcd(...val){
    console.log(val);
}

abcd(1,2,3,4,5,6,7,8,9,10)

function abc(a,b,c,...val){
    console.log(a,b,c,val);
}
abc(1,2,3,4,5,6,7,8,9,0);

//return matlab jaha se aaye ho wahi daal denge
 function abcd(v){
    return 12 + v; 

 }
 let val1=abcd(10);
 console.log(val1);

//  first class function  -->ye ek concept hai jisme functions ko values ki tarah treat kar sakte hai
//1.example
// function harsh(val2){
//     val2();
// }

// harsh(function(){
//     console.log("hey");
// });
//2.example
//let abc = function(){
//     console.log("abc")
//  }



// higher order function vo hota jo return kare  function ya fir accept kare ek function apne parameter mein

// syntax1
// function hars(val3){

// }
// hars(function(){

// });

// syntax2
 function har(){
    return function(){
        console.log("heyhey");
    };
 }

 har ()();

//  pure vs impure functions

// aise function jo ki bahar ki value ko naa badle wo hai pure function
let a = 12;
function ha(){
    console.log("heheheh");
}

// aise function jo baahar ki value ko badal de wo hai impure functions

let b = 12;
function h(){
    a++;
    console.log(a);
}

// closures -> ek function jo return kare ek aur function aur return hone waala function hamesha use karenge parent function ka koi variable

function hh(){
    let a = 12;
    return function(){
        console.log(a);
    }
}

// lexical scoping -> (ye ek rule hai) Lexical scoping ka matlab hai ki ek function kin variables ko access kar sakta hai, ye depend karta hai ki function code mein kahan define kiya gaya hai, na ki kahan call kiya gaya hai.

function aa(){
    let a = 12;
    function aaa(){
        let b = 13;
        function aaaa(){
            let c = 14 ;
        }
    }
}

// IIFE(immediately invoked function expressions)->IIFE ek aisa function hota hai jo define hote hi automatically execute ho jata hai.

// Isko call karne ke liye alag se function name use nahi karna padta.

(function(){
   console.log("heyheye")
})();

// agar aapne parameter banaaye and aapne unme arguments nahi bheje to fir vo value parameter ki undefined ho jaayegi

function hhh(a,b,c,d){
    console.log(a,b,c,d);
}
hhh();

//destructured

function ahh({name , age}){
    console.log(name,age);
}
ahh({name:"harsh" , age: 21});

// spread
function ahhh(a,b,c,d){
    console.log(a,b,c,d);
}

let arr = [1,2,3,4];
ahhh(...arr);

//nested function

function ha(){
    function hah(){
        console.log("nested");
    }
    hah();
}
ha();

//anonymous function -> jiska koi naam nah ho
// callback function
function bb(){

}
bb(function(){//function given as argument in known as callback function

})

//this keyword
//this ek aisa keyword hai jo ki dynamic hai iski value badal jati hai bar bar

console.log(this);// iski abhi value window hai

let obj = {
    name: "harsh",
    fnc:function(){
        console.log(this);// ab this object return karega
    },
};
obj.fnc();

//range between 0 to 1 
var a4 = Math.random()*100;
//math.floor() jo no. decimal mein hai uske js uss se chota jo bhi integer hoga usko return karega let say a = 4.2 so js chota no jo integer ho that is 4 so math.floor() 4 return karega
var b4 = Math.floor(a4);
console.log(a4);
console.log(b4);
