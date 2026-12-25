// use + as prefix to make it string
// use Number()
// use parseInt()


let num =(prompt("Enter Number"));
if(num===null){
    console.error("you pressed cancel");
}
else if(num.trim()===""){
    console.error("plz enter a valid input !!");
}

else {
    num=Number(num);
    if(num>0){
    console.log(`${num} is positive`);
    }
    else if(isNaN(num)){
        console.error("plz print a number!!")
    }
    else if(num===0){
        console.log(`${0} is neither negative nor positive`)
    }
    else{
    console.log(`${num} is negative `);
    }
}