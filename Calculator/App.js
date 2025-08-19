let screen = document.getElementById("screen");
let firstNum = "";
let secondNum = "";
let op = "";

function pressBtn(val) {
  if (op === "") {
    firstNum += val;
    screen.value = firstNum;
  } else {
    secondNum += val;
    screen.value = secondNum;
  }
}

function setOp(o) {
  if (firstNum !== "") {
    op = o;
  }
}

function getResult() {
  let X = parseFloat(firstNum);
  let Y = parseFloat(secondNum);
  let result = "";

  if (op === "+") result = add(X, Y);
  if (op === "-") result = sub(X, Y);
  if (op === "*") result = mul(X, Y);
  if (op === "/") result = div(X, Y);

  screen.value = result;
  firstNum = result.toString();
  secondNum = "";
  op = "";
}

function clearAll() {
  firstNum = "";
  secondNum = "";
  op = "";
  screen.value = "";
}

function add(X, Y) { return X + Y; }
function sub(X, Y) { return X - Y; }
function mul(X, Y) { return X * Y; }
function div(X, Y) {
  if (Y === 0) return "Error";
  return X / Y;
}
