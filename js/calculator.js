// 取得畫面與音效元件
const display = document.getElementById("display");
const formula = document.getElementById("formula");
const clickSound = document.getElementById("clickSound");
const resultSound = document.getElementById("resultSound");
const soundToggle = document.getElementById("soundToggle");

// 儲存目前數字、前一個數字及運算子
let current = "0";
let previous = null;
let operator = null;
let replace = false;

function playSound(audio) {
    if (!soundToggle.checked) return;
    audio.currentTime = 0;
    audio.play().catch(function () {});
}

function show() {
    display.textContent = current;
    formula.textContent = previous === null ? "" : previous + " " + ({"+":"+", "-":"−", "*":"×", "/":"÷"}[operator] || "");
}

// 四則運算，不使用 eval()
function calculate(a, b, op) {
    switch (op) {
        case "+": return a + b;
        case "-": return a - b;
        case "*": return a * b;
        case "/": return b === 0 ? NaN : a / b;
    }
    return b;
}

function format(value) {
    return Number.isFinite(value) ? String(Number(value.toPrecision(12))) : "錯誤";
}

function reset() {
    current = "0";
    previous = null;
    operator = null;
    replace = false;
}

// 處理按鍵輸入
function handleKey(key) {
    playSound(key === "=" ? resultSound : clickSound);
    if (key === "C") {
        reset();
    } else if (/^[0-9.]$/.test(key)) {
        if (current === "錯誤") reset();
        if (replace) { current = "0"; replace = false; }
        if (key === ".") {
            if (!current.includes(".")) current += ".";
        } else if (current.length < 14) {
            current = current === "0" ? key : current + key;
        }
    } else if (key === "Backspace") {
        if (!replace && current !== "錯誤") current = current.slice(0, -1) || "0";
    } else if (key === "%") {
        if (current !== "錯誤") current = format(Number(current) / 100);
    } else if (["+", "-", "*", "/"].includes(key)) {
        if (current === "錯誤") return;
        if (previous !== null && !replace) current = format(calculate(previous, Number(current), operator));
        if (current === "錯誤") { previous = null; operator = null; show(); return; }
        previous = Number(current);
        operator = key;
        replace = true;
    } else if (key === "=" && previous !== null) {
        current = format(calculate(previous, Number(current), operator));
        previous = null;
        operator = null;
        replace = true;
    }
    show();
}

// 滑鼠、觸控與鍵盤皆可操作
 document.querySelectorAll("[data-key]").forEach(function (button) {
    button.addEventListener("click", function () { handleKey(button.dataset.key); });
});

document.addEventListener("keydown", function (event) {
    if (event.target.matches("input") || event.ctrlKey || event.altKey || event.metaKey) return;
    const key = event.key === "Enter" ? "=" : event.key === "Escape" ? "C" : event.key;
    if (/^[0-9.+*/%=-]$/.test(key) || key === "Backspace" || key === "C") {
        event.preventDefault();
        handleKey(key);
    }
});
show();
