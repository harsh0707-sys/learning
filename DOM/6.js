let btn = document.querySelector('button');
let body = document.querySelector('body');

var arr=['Hey! I am Harshit','Sheryians is best.','Harsh is Handsome','harsh is smart','love js','keep practicing guyz...'];

btn.addEventListener("click",function(){
    let h1 = document.createElement('h1');

    let i = Math.floor(Math.random()*arr.length);
    let x = Math.random()*80;
    let y = Math.random()*80;
    let r = Math.random()*360;
    let s = Math.random()*3;
     

     h1.innerHTML=arr[i];
     h1.style.position='absolute';
     h1.style.left= x+'%';
     h1.style.top= y+'%';
     h1.style.rotate= r+'deg';
     h1.style.scale= s;

     body.appendChild(h1);

})