//table
for(let i=1;i<=10;i++){
    console.log(`5 x ${i} = ${5*i}`);
}
//count
let count=0;
for(let i=1;i<16;i++){
    if(i>8){
        count++;
        console.log(i);
    }
}
console.log(`total count is ${count}`);
// password access
let password = "harsh"
 let pass = prompt("Enter Your Password");
  if (pass===null){
    console.error("you cancelled it")
  }
  
  else{
    pass=pass.trim();
    if(pass===password){
        console.log("ACCESS GRANTED");
    }
    else{
        console.warn("INVALID PASSWORD");
    }
  }