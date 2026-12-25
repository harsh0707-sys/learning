let attempt = 0;
let flag = false;
let pass = "harsh";

let password = prompt("password btao");
attempt++;

if(password===pass) flag =true;

while(password!==pass){
    if(attempt===3){
        console.error("accoutn locked");
        break;
    }
    password = prompt("password batao");
    if(password === pass) flag = true;
    attempt++
}
 if(flag===true){
    console.log("account opened");
 }