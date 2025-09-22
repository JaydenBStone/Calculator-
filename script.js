function add (a,b){
 return a + b;
}

function subtract (a,b){
 return a - b;
}

function multiply (a,b){
 return a * b;
}

function divide (a,b){
   if (b === 0) return "Error: Cannot divide by 0";
 return a / b 
}

let valA = 0; 
let operator = null; 
let valB = null;

function operate (valA, operator, valB){
  switch(operator){
    case '+' :
      return add(valA, valB);
    case '-' :
      return subract(valA, valB);
    case '*' :
      return multiply(valA, valB);
    case '/' :
      return divide(valA, valB);
    default:
     return 'Invalid operator';
  }
}

