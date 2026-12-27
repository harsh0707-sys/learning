//object declaration
let obj = {
    name: "harsh",
    age:21,
    khaana:"dal chawal"
};

console.log(obj.name);//way1 to access obj properties
console.log(obj['name']);//way2 to access obj properties

let aa="name";
console.log(obj[aa]);

//delete

delete obj.name;
console.log(obj);

//nested object
const user = {
    name:"harsh",
    address: {
        city:"saharanpur",
        pin:247001,
        location:{
            lat:23.2,
            lng:77.4,
        },
    },
};

user.address.location.lng;

let {lat , lng } = user.address.location;
console.log(lat , lng);

//for-in loop

let obj1 = {
    name: "harsh",
    age:21,
    email:"harsh@male.com",
}

for(let key in obj1){
    console.log(key ,":",obj1[key]);
}


//object.keys- object ki saari keys ko array mein dal deta hai
console.log(Object.keys(obj1));

//object.entries()-JavaScript mein Object.entries() method ka use object ki saari properties ko key-value pairs ki array mein convert karne ke liye hota hai.
console.log(Object.entries(obj1));

//spread operator

let obj2 ={...obj1};
console.log(obj2);

//object.assign
let obj3 = Object.assign({},obj1);
console.log(obj3);

//deep cloning-if we copy nested object using spread operator than only main obj elemts are copied and nested obj were copied by reference so if you change property of nested obj in copied obj than it will also change in main obj so to prevent from that we use deep cloning

let abc={
    name:"harsh",
    age:21,
    adress:{
         city:"bhopal",
    },
};
//Step 1: JSON.stringify()

//Object ko JSON string mein convert karta hai.

//Step 2: JSON.parse()

//JSON string ko wapas JavaScript object mein convert karta hai.
let abc2 = JSON.parse(JSON.stringify(abc));

abc2.adress.city="saharanpur";
console.log(abc);
console.log(abc2);

//computed properties
let role = "admin";

   let abc3={
    name:"harsh",
    age:21,
    adress:{
         city:"bhopal",
    },
    [role]:"harsh",
};