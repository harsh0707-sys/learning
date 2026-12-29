//after some time interval it call function

// setTimeout(function(){
//     console.log("hello1");
// },5000)
// setTimeout(function(){
//     console.log("hello2");
// },2000)
// setTimeout(function(){
//     console.log("hello3");
// },4000)

//after each 1000ms of interval it perform function again and again

// setInterval(function(){
//     console.log('hello guys..');
// },1000);


let a = 0;
let int = setInterval(function(){
    a++;
    console.log(a);
},1000);

setTimeout(function(){
    clearInterval(int)//clearInterval() break the loop of setInterval ()
},50000);



let btn = document.querySelector('button');
let h1 = document.querySelector('h1');


btn.addEventListener('click',function(){
    h1.innerHTML='Changing user...';

    setTimeout(() => {
        h1.innerHTML='Hello I am Harshhhh';
    }, 2000);
})