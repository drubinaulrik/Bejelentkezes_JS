document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const errorMsg = document.getElementById("errorMsg");

    // Email ellenőrzés regex-szel
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        errorMsg.textContent = "Érvénytelen email formátum!";
        return;
    }

    if (password.length < 6) {
        errorMsg.textContent = "A jelszónak legalább 6 karakter hosszúnak kell lennie!";
        return;
    }

    errorMsg.textContent = "";
    alert("Sikeres bejelentkezés!");
});
