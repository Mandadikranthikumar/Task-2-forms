let users = JSON.parse(localStorage.getItem("users")) || [];
let loggedInUser = JSON.parse(localStorage.getItem("loggedInUser")) || null;

function saveData() {
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("loggedInUser", JSON.stringify(loggedInUser));
}
if (document.getElementById("welcomeUser")) {
    if (loggedInUser) {
        document.getElementById("welcomeUser").innerHTML =
            "Hello, " + loggedInUser.fullName + "!";
    } else {
        window.location.href = "index.html";
    }
}
function registerUser() {

    let fullName = document.getElementById("fullName").value.trim();
    let email = document.getElementById("email").value.trim();
    let mobile = document.getElementById("mobile").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    if (!fullName || !email || !mobile || !password || !confirmPassword) {
        alert("Please fill all fields");
        return;
    }
    if (password !== confirmPassword) {
        alert("Passwords do not match");
        return;
    }
    let existingUser = users.find(user => user.email === email);
    if (existingUser) {
        alert("Email already registered");
        return;
    }
    users.push({
        fullName,
        email,
        mobile,
        password
    });
    saveData();
    alert("Registration Successful");
    window.location.href = "index.html";
}
function loginUser() {
    let email = document.getElementById("loginEmail").value.trim();
    let password = document.getElementById("loginPassword").value;
    let user = users.find(
        user => user.email === email && user.password === password
    );
    if (user) {
        loggedInUser = user;
        saveData();
        alert("Login Successful");
        window.location.href = "home.html";
    } else {
        alert("Invalid Email or Password");
    }
}
function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "index.html";
}
function togglePassword(inputId, icon) {
    let input = document.getElementById(inputId);
    if (input.type === "password") {
        input.type = "text";
        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");
    } else {
        input.type = "password";
        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye");
    }
}