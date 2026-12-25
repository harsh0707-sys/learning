let password = "harsh";

let i=1;
while(i<4){
   let  pass=prompt(`ENTER YOUR PASSWORD ATTEMPT NO. ${i}` );
    
    if(pass===null){
            alert(` You pressed cancel ${3-i} attempt left`);
            console.warn("you pressed cancel");
            break;
    }
    else  {
        pass=pass.trim();
        if(pass===password){
        console.log("ACCESS GRANTED");
        break;
        }
        else{
            alert(`INVALID PASSWORD ${3-i} attempt left`);
            console.error("INVALID PASSWORD");
        }
        if(i===3){
        alert("Zero Attempts Left System Locked");
        console.log("system locked");
     }
     
    }
    
   i++;
}


// let pass = "harsh";
// let attempt = 0;
// let password = prompt("Enter Your Password");
// attempt++;
// if(pass===password){
//     console.log("access grated");
// }
// while(pass!==password){
   
//     if(attempt===3){
//         console.log("system locked");
//         break;
//     }
//     password = prompt("Enter Your Password");
//     if(pass===password){
//         console.log("access granted");
//     }
//     attempt++;
// }

