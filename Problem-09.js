// Factorial of a number

let fact = 1;
function factorial(n){

  for (let i = 1; i <= n; i++){
    fact *= i;
  }

  return fact;
}

console.log(factorial(5));
