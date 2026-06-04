/*() => {
    
}

const name = (params) => {
    
}

setTimeout(() => {
    
}, delayInms);

function test (){
    console.log(1);
    return 10 ;
    console.log(2);
}
console.log(test());*/

function lana(tab){
var tab=[160,3,1719,19,11,13,-21]
var evenCount=0
var oddCount=0
for (var i = 0; i < tab.length;i++){
    if(tab[i]% 2 ===0){
        evenCount++;
    }else{
        oddCount++;
    }
 } 
 if(evenCount===1) {
    for (var i = 0; i <tab.length; i++) {
        if (tab[i]%2===0){ 
            return tab[i];
        }
    }
 } else{
  for (var i = 0; i <tab .length;i++) {
    if(tab[i] %2 !==0){
        return tab[i];
    }
    
  }
 }
}
console.log(lana([160,3,1719,19,11,13,-21]));


var str = 'Hey fellow warriors'
function spinword(str){
var words=str.split(' ');
for(var i=0;i<words.length;i++){
    if(words[i].length>=5){
words[i]=words[i].split('').reverse().join('');
    }
 }
  return words.join(' ');
}
console.log(spinword('Hey fellow warriors'));
