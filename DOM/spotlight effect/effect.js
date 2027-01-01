addEventListener("mousemove",function(val){
    document.body.style.setProperty('--x',val.x + 'px');
    document.body.style.setProperty('--y',val.y + 'px');
})