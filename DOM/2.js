let inc = document.querySelector('#inc');
let dec = document.querySelector('#dec');
let h1 = document.querySelector('h1');

let i = 0;

inc.addEventListener('click',function(){
     
    i++;
    h1.innerHTML=i;
     
})
dec.addEventListener('click',function(){
     
    i--;
    h1.innerHTML=i;
     
})