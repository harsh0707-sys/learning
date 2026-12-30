let img = document.querySelector('img');
let love = document.querySelector('#love');

let i = 0;
img.addEventListener('dblclick',function(){
    love.style.opacity=0.7;
    love.style.transform =' translate(-50%,-50%) scale(1) rotate(0deg) ';
    if(i%2===0){
        setTimeout(function(){
        love.style.transform =' translate(-50%,-300%) scale(1) rotate(-80deg)';
        
    },800);
    i++;
    }
    else{
        setTimeout(function(){
        love.style.transform =' translate(-50%,-300%) scale(1) rotate(80deg)';
        
    },800);
    i++;
}

    setTimeout(function(){

        love.style.opacity=0;
        
    },1000);
    setTimeout(function(){
        love.style.transform =' translate(-50%,-50%) scale(0) rotate(0deg)';
        
    },1200);
})