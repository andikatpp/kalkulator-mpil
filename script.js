let display = document.getElementById("display");

function inputValue(value) {
    display.textContent += value;
}

function hitung() {
    try {
        display.textContent = eval(display.textContent);
    } catch {
        display.textContent = "Error";
    }
}

function resetCalc() {
    display.textContent = "";
}
