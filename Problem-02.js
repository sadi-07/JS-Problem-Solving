//Count vowel in a string

let count = 0;
function countVowels(str){

  for (let char of str.toLowerCase()){
    if ( char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u'){
      count++;
    }
  }
  return count;
}

console.log(countVowels("Programming Hero"));
