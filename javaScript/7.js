let words = prompt("words bolo");
count=0;

while(words!=="stop"){
     if(words === "yes"){
        count++;
     }
     words=prompt("word btao");
}
 
console.log(`total times yes count: ${count}`);