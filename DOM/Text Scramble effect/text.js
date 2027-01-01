let p = document.querySelector('p');
const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
const text = p.innerText;



p.addEventListener('mouseenter',function(){
     
   setInterval( function(){
    const str = text.split('').map((char,index)=>{
        return characters.split('')[ Math.floor( Math.random()*characters.length ) ]
    }).join("")

    p.innerText=str;
   },30) ;

})