const buttons = document.querySelectorAll(".btn");
const display = document.querySelector(".display");
const display2 = document.querySelector(".display2");

const resultBtn = document.querySelector(".result");

let value = "";
let secValue = "";
let operator = "";
let flag = 0;

// Number buttons
buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (flag === 0) {
      display.value += btn.innerText;
      value = display.value;
    } else {
      display.value += btn.innerText;
      secValue = display.value;
    }
  });
});

// Operator buttons
const opBtn = document.querySelectorAll(".btnOp");

opBtn.forEach((opB) => {
  opB.addEventListener("click", () => {
    if (value === "") return;
    operator = opB.innerText;
    display2.value = operator;
    display.value = "";
    flag = 1;
  });
});

// Result button
resultBtn.addEventListener("click", () => {
  let result;

  switch (operator) {
    case "+":
      result = Number(value) + Number(secValue);
      break;

    case "-":
      result = Number(value) - Number(secValue);
      break;

    case "/":
      result = Number(value) / Number(secValue);
      break;

    case "%":
      result = Number(value) % Number(secValue);
      break;

    default:
      return;
  }

  display.value = result;
  display2.value = "";

  // Store result for next calculation
  value = result.toString();
  secValue = "";
  operator = "";
  flag = 0;
});
