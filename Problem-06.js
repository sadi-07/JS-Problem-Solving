// Sum of the numbers of an array

let sum = 0;
function sumArray(arr){

  for (let num of arr){
    sum += num;
  }
  
  return sum;
}

console.log(sumArray([1, 2, 3, 4]));
