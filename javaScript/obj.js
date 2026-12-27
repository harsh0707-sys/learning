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

