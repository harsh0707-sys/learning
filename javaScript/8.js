for(let i =1 ; i < 51 ; i++){
    if(i%7===0){
        console.log(i);
    }
}


sum = 0;
for(let j =1 ; j<51 ; j++){
    if(j % 2 !== 0){
        sum+=j;
    }
}
console.log(`sum of all odd no. from 1 to 50 is ${sum}`);



let start = +prompt("enter start");
let end = +prompt("enter end");
if(start>end){
    console.error("start is never bigger than end")
}
for(let i = start ; i <= end ; i++){
    console.log(i);
}


let count = 0;
for(let i = 0 ; i<21 ;i++){
    if(count===3){
        break;
    }
    if(i%2!==0){
        console.log(i);
        count++;
    }
}



let num;
let count1=0;
for(let i=1 ;i<6 ; i++){
    num=+prompt(`Enter number ${i}`);
    if(num>0){
        count1++;
    }
}
console.log(`total +ve no. are ${count1}`);