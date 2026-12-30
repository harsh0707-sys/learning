let keys = document.querySelectorAll('.key');

function playSound(key) {
    let audio = new Audio(key.dataset.sound);
    audio.currentTime = 0;
    audio.play();
}

keys.forEach(function(key) {

    key.addEventListener('click', function() {
        
        playSound(key);
        
    });
});

document.addEventListener('keydown',function(val){
    let key = document.getElementById(val.key);


        playSound(key);
    
})