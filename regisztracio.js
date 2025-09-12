document.getElementById("registerForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const email = document.getElementById("regEmail").value.trim();
    const password = document.getElementById("regPassword").value.trim();
    const password2 = document.getElementById("regPassword2").value.trim();
    const errorMsg = document.getElementById("regErrorMsg");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        errorMsg.textContent = "Érvénytelen email formátum!";
        return;
    }

    if (password.length < 6) {
        errorMsg.textContent = "A jelszónak legalább 6 karakter hosszúnak kell lennie!";
        return;
    }

    if (password !== password2) {
        errorMsg.textContent = "A két jelszó nem egyezik!";
        return;
    }

    errorMsg.textContent = "";
    alert("Sikeres regisztráció!");
});
