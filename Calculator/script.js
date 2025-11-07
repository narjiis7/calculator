const tempDisplay = document.querySelector("#temp");
const resultDisplay = document.querySelector("#result");
const historyParent = document.querySelector("ul");
const acButton = document.getElementById("ac-button");
const display = document.getElementById("temp");
const scrollable = document.querySelector("#scrollable");

const historyList = [];
let tempInput = "0";
const operations = ["+", "-", "/", "*"];

// حذف آخر رقم
function deleteLastDigit() {
  if (tempInput.length > 1) {
    tempInput = tempInput.slice(0, -1);
  } else {
    tempInput = "0";
  }
  _reRender();
  console.log("after delete", tempInput);
}

function clearAll() {
  tempInput = "0";
  resultDisplay.textContent = "0";
  _reRender();
}

function calculateSquareRoot() {
  const value = parseFloat(resultDisplay.textContent);
  if (value < 0) {
    resultDisplay.textContent = "خطأ";
    return;
  }

  const result = Math.sqrt(value);
  tempInput = result.toString();
  _reRender();
}


function calculateSquare() {
  const value = parseFloat(resultDisplay.textContent);
  const result = Math.pow(value, 2);
  tempInput = result.toString();
  _reRender();
}

const calcResults = (saveToHistory) => {
  const lastInput = tempInput[tempInput.length - 1];
  if (operations.includes(lastInput)) return;

  if (saveToHistory) {
    historyList.push(tempInput);
    console.log(historyList);

    historyParent.innerHTML = "";
    historyList.forEach((item) => {
      const li = document.createElement("li");
      li.innerHTML = `<div class="p-5 pb-0 text-white/50 text-right text-3xl">${item}</div>`;
      historyParent.appendChild(li);
    });
  }

  resultDisplay.textContent = eval(tempInput.replace("x", "*"));
};


const _reRender = () => {
  tempDisplay.textContent = tempInput;
  calcResults();
};


const handleButtonPress = (input) => {
  const isOperationPressed = operations.includes(input);
  const isEmptyOutput = resultDisplay.innerHTML === "0";
  const displayText = tempDisplay.innerText;

  if (displayText === "0") {
    tempInput = input;
    _reRender();
    return;
  }

  if (isOperationPressed && !isEmptyOutput) {
    tempInput = resultDisplay.innerText + input;
    _reRender();
    return;
  }

  tempInput = displayText + input;
  _reRender();
};

acButton.addEventListener("click", () => {
  tempInput = "0";
  resultDisplay.textContent = "0";
  _reRender();
});


function scrollToBottom() {
  scrollable.scrollTop = scrollable.scrollHeight;
}
scrollToBottom();
const observer = new MutationObserver(scrollToBottom);
observer.observe(scrollable, { childList: true, subtree: true });

_reRender();