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

let valA = null; 
let operator = null; 
let valB = null;
let shouldReset = false;

function operate (valA, operator, valB){
  switch(operator){
    case '+' :
      return add(valA, valB);
    case '-' :
      return subtract(valA, valB);
    case 'x' :
      return multiply(valA, valB);
    case '%' :
      return divide(valA, valB);
    default:
     return 'Invalid operator';
  }
}



const display = document.querySelector('.display')

document.querySelectorAll('.number').forEach(btn => {
  btn.addEventListener('click', () => {
    if (shouldReset) {
      display.textContent = '';
      shouldReset = false;
    }
    display.textContent += btn.dataset.value;
  })
})

document.querySelectorAll('.operator').forEach(btn => {
  btn.addEventListener('click', () => {
    if (valA && operator && display.textContent) {
      valB = display.textContent;
      display.textContent = operate(+valA, operator, +valB);
      valA = display.textContent;
    } else {
      valA = display.textContent;
    }
    operator = btn.dataset.operator;
    shouldReset = true;
  });
});

document.querySelector('.equals').addEventListener('click', () => {
  if (!valA || !operator) return;
  valB = display.textContent;
  display.textContent = operate(+valA, operator, +valB);
  valA = display.textContent;
  operator = null;
});