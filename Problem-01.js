//Reverse a string

let reversed = "";
function reverseString(str){
  for (let i = str.length-1; i >= 0; i--){
    reversed += str[i];
  }
  return reversed;
}

console.log(reverseString("sadi"));
