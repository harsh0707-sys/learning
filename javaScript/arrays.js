//array declaration
let marks = [10,40,52,37,92];
let a = marks[0];
console.log(a);

//modify array

marks[2]=90;
console.log(marks);

//array methods
marks.push(1000); //add element to last
console.log(marks);


marks.pop();//remove last element
console.log(marks);


marks.shift();//remove 1st element
console.log(marks);

marks.unshift(0);//add element to first
console.log(marks);

marks.splice(2,1);//beech se value htata hai--1st argument mey btate hai kaha se value htani hai aur 2nd argumet mey btate hai kitni values htani hai
console.log(marks);

marks.splice(2,0,"harsh","rohilla");//2nd index se suru krna hai koi element ni htana aur harsh ko add krna 



let newmarks = marks.slice(0,3);//copy deta hai array ki 1st arg mey dalte hai kaha se aur 2nd mey kaha tak ki value chahiye 
console.log(newmarks);


marks.reverse();//reverse your main array
console.log(marks);


//sort()-is used to sort array in which you need to pass the given function in it if you want ascending order than you go with return a - b and for desc order it is 
// return b - a;
//aur ye orignal array mey change lata hai
let arr = [11,62,2,8,25];
let sr = arr.sort(function(a,b){
    return a-b;//ascending order
})
// let sr1 = arr.sort(function(a,b){
//     return b-a;// descending order
// })



//forEach
arr.forEach(function(val){
    console.log(val);
})

//map
//map sirf tab use karna jab apko new array bnana hai pichhla array ke data ko use krke

// map dikhte hi mann mey ek blank array bnao

let newarr = arr.map(function(val1){
    return 12;
})
console.log(newarr);


//filter
//ye bhi ek naya array bnata pichhle array ke data ke basis par lekin ye filter krta hai konsi value chahiye aur konsi nahi....agr return kra true toh vo val nayi array mey jayegi aur agar false return kra toh nahi jayegi
 let arr1 =[1,2,3,4,5,6,7,8]
let newarr2=arr1.filter(function(val2){
      if(val2>4) return true;
});
console.log(newarr2);



//reduce
//JavaScript ka reduce() method array ke saare elements par operation perform karke unhe ek single value mein convert kar deta hai.

//Simple Hinglish mein: Array ke multiple elements ko combine karke ek final result nikalna ho, toh reduce() use karte hain.
// Yahan do important parameters hain:
// - acc = Accumulator (jo result ab tak collect karta hai).
// - val3 = Current value (array ka current element).
// 0 = Initial value of accumulator.

let ans = arr1.reduce(function(accumulator , val3){
    return accumulator+val3;
},0);

//find()
//JavaScript mein find() method ka use array ke andar kisi element ko search karne ke liye hota hai.

//Ye array ka pehla element return karta hai jo di hui condition ko satisfy karta hai.
let ha =[1,2,31,1,3,1,4]
let va = ha.find(function(val){
    return val === 1;
})


//some()
// JavaScript mein some() method ka use check karne ke liye hota hai ki array mein kam se kam ek element given condition ko satisfy karta hai ya nahi.

// Ye hamesha true ya false return karta hai.
 let va1 = ha.some(function(v1){
    return v1>30;
 });

 //every()
//  JavaScript mein every() method ka use check karne ke liye hota hai ki array ke saare elements given condition ko satisfy karte hain ya nahi.

// Ye hamesha true ya false return karta hai.
 let eve = ha.every(function(v2){
    return v2<32;
 })

 //destructuring--Array ki values ko variables mein extract karne ke liye square brackets [] use karte hain.

 //Agar kisi element ki value nahi chahiye toh comma laga kar skip kar sakte hain.

 let arr3 =[1,2,3,4,5,6];
 let [c,b, , d]=arr;

 //spread operator

 let arr4=[1,2,3,4,5,6,7,8]
 let arr5=[...arr4]
 console.log(arr4);
 console.log(arr5);

 //indexOf

 let e = arr4.indexOf(6);
 console.log(e);