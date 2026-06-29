// public/js/dashboard.js

window.onload = async () => {

try{

const response = await fetch("/dashboard");

const data = await response.json();

if(!data.success){

window.location.href="/login.html";

return;

}

document.getElementById("username").innerText=data.user.name;

}catch(error){

window.location.href="/login.html";

}

};

const logoutBtn=document.getElementById("logoutBtn");

if(logoutBtn){

logoutBtn.addEventListener("click",async()=>{

const response=await fetch("/logout");

const data=await response.json();

alert(data.message);

window.location.href="/login.html";

});

}