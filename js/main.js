// 取得登入按鈕與音效元件
const loginButton = document.getElementById("loginButton");
const clickSound = document.getElementById("clickSound");

// 播放音效後跳轉至計算機頁面
loginButton.addEventListener("click", function () {
    loginButton.disabled = true;
    clickSound.currentTime = 0;
    clickSound.play().catch(function () {});

    setTimeout(function () {
        window.location.href = "calculator/calculator.html";
    }, 300);
});
