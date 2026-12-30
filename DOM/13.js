// h1=document.querySelectorAll('h1');

// h1[1].innerHTML='bye bye';

// h1.forEach(function(val) {
//     console.log(val.innerHTML);
// });

// let outer=document.querySelector('#outer');

// console.log(outer.childNodes[0].innerHTML='hii');
// console.log(outer.childNodes);


let btn = document.querySelectorAll('button');


btn.forEach(function(val){
    val.addEventListener('click',function(){
        if(val.innerHTML==='Add Friend'){
           val.innerHTML='Remove';
        }
        else{
            val.innerHTML='Add Friend';
        }
    })
})