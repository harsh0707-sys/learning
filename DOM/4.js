// let arr = ["harsh","rudra","dev","sony","vasu","babita","nikky","nishu","neha"];

// let a = Math.floor(Math.random()*arr.length);

// console.log(arr[a]);
let h1 = document.querySelector('h1');
let btn = document.querySelector('button');
let body = document.querySelector('body');

let arr = [
    {
        team:'CSK',
        primary:'Yellow',
        secondary:"blue",
    },
    {
        team:'RCB',
        primary:'Red',
        secondary:"green",
    },
    {
        team:'MI',
        primary:'blue',
        secondary:"gray",
    },
    {
        team:'KKR',
        primary:'purple',
        secondary:"gold",
    }];

btn.addEventListener('click',function(){
     let a = arr[Math.floor(Math.random()*arr.length)];
     

     h1.innerHTML=a.team;
     h1.style.backgroundColor=a.secondary;
     body.style.backgroundColor=a.primary;
})








