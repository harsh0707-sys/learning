//selection of element
//for selecting all tags used querySelectorAll();
let h1 = document.querySelector('h1');//by this method we need to use # for selecting id.
console.log(h1);


let btn = document.querySelector('button');


//for selecting id there is a specific method
let h = document.getElementById('hero');//this method is specific for id so dont need of #


//for selecting class
let a = document.getElementsByClassName('class');


//changing HTML
//h1.textContent is used treat all item as string like i tag is properly working with innerhtml but in textContent it also print as a string
h1.innerHTML='<i>I am batman </i>';
h.innerHTML='changed';
a.innerHTML='hehehehe';

//changing in css
h1.style.color='red';
h1.style.backgroundColor="blue";

//event listener
btn.addEventListener('click',function(){
    h1.innerHTML='I am Harshit';
    h1.style.color='gold';
    h1.style.fontWeight='bold';
});