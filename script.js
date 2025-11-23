function validateForm() {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    //can't be empty
    if (username === "") {
        alert("Username cannot be empty.");
        return false;
    }
    let hasLetter = false;
    let hasSymbol = false;
    for (let i = 0; i < password.length; i++) {
        let ch = password[i];
        //Form Validation
        if ((ch >= 'A' && ch <= 'Z') || (ch >= 'a' && ch <= 'z')) {
            hasLetter = true;
        }
        else if (!(ch >= '0' && ch <= '9')) {
            hasSymbol = true;
        }
    }
    if (password.length < 8 || !hasLetter || !hasSymbol) {
        alert("Password must be at least 8 characters long, contain a letter and a symbol.");
        return false;
    }
    alert("Login successful!");
    return true;
}
