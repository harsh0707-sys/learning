// prompt kuch bhi loge vo ek string hongi
let age=prompt("age btao");
console.log(typeof age);
console.log(age + 5);
let value = Number(age);
console.log(value + 5);
//mullish coalescing operator- if phele value null ho toh ?? ke baad ka code chlta h
let user=null;
 user ?? console.log("user not found");
 //optional chaining- dekhta h ki particular ke andr value hai agr nhi h toh error nhi deta
 let obj = {};

 obj?.name?.first;
 if(" "){
    console.log("a");
 }
 else{
    console.log("b");
 }