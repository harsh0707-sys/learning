//creating html element
// let btn = document.createElement('button');

// btn.innerHTML = 'Download';
// let body = document.querySelector('body');
// body.appendChild(btn);
// btn.style.color = 'red';


let btn = document.querySelector('button');
let body = document.querySelector('body');
btn.style.position='absolute';
btn.style.zIndex='2';


btn.addEventListener('click',function(){
     let div = document.createElement('div');
     let x = Math.random()*100;
     let y = Math.random()*100;
     let c1 = Math.random()*100;
     let c2= Math.random()*256;
     let c3 = Math.random()*256;
     let r = Math.random()*360;
     
     div.style.height="50px";
     div.style.width="50px";
     div.style.position="absolute";
     div.style.left= x +"%";
     div.style.top= y +"%";
     div.style.backgroundColor =`rgb(${c1},${c2},${c3})`;
     div.style.rotate=`${r}deg`;
     
     body.appendChild(div);
})