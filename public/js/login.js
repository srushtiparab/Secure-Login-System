// public/js/login.js

const loginForm = document.getElementById("loginForm");

if (loginForm) {

loginForm.addEventListener("submit", async (e) => {

e.preventDefault();

const email = document.getElementById("email").value.trim();

const password = document.getElementById("password").value;

const response = await fetch("/login", {

method: "POST",

headers: {

"Content-Type": "application/json"

},

body: JSON.stringify({

email,

password

})

});

const data = await response.json();

alert(data.message);

if (data.success) {

window.location.href = "/dashboard";

}

});

}