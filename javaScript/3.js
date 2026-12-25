let age =(prompt("Enter your age"));
if(age===null){
    console.error("you pressed cancel");
}
else if(age.trim()===""){
    console.error("plz enter a valid input !!");
}

else {
    age=Number(age);
    if(age>=18){
    console.log("eligible");
    }
    else if(isNaN(age)){
        console.error("plz enter a valid number!!")
    }
    else if(age<0){
        console.log("negative age not valid")
    }
    else{
    console.log("`not eligible `");
    }
}