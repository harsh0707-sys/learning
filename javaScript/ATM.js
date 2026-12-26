let balance = 1000;

let count=0;

while(count!==3 && balance>0)
{
    let amt = +prompt("amount btao");
    if(amt<=balance){
    balance-=amt;
    console.log(`remaing balance ${balance}`);
    }
    else{
    console.log(`insufficient balance current balance: ${balance} and required balance ${amt}`);
    break;
    }
    count++;
}
