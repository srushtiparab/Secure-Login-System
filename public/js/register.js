// public/js/register.js

const registerForm = document.getElementById("registerForm");

if (registerForm) {

registerForm.addEventListener("submit", async (e) => {

e.preventDefault();

const name = document.getElementById("name").value.trim();

const email = document.getElementById("email").value.trim();

const password = document.getElementById("password").value;

const confirmPassword = document.getElementById("confirmPassword").value;

const response = await fetch("/register", {

method: "POST",

headers: {

"Content-Type": "application/json"

},

body: JSON.stringify({

name,

email,

password,

confirmPassword

})

});

const data = await response.json();

alert(data.message);

if (data.success) {

window.location.href = "/login.html";

}

});

}