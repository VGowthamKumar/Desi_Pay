// DesiPay Login
document.addEventListener("DOMContentLoaded", () => {
    const mobile = document.querySelector("#mobile");
    const password = document.querySelector("#password");
    const remember = document.querySelector("#Remember");
    const btn = document.querySelector("button");
    if (localStorage.rememberMobile) {
         mobile.value = localStorage.rememberMobile;
          remember.checked = true; 
        }
    btn.onclick = () => {
        if (!/^\d{10}$/.test(mobile.value)) { 
            alert("Enter valid mobile"); 
            return; 
        }
        const users = JSON.parse(localStorage.getItem("users") || "[]");
        const user = users.find(u => u.mobile === mobile.value && u.password === password.value);
        if (!user) { 
            alert("Invalid credentials"); 
            return; 
        }
        sessionStorage.currentUser = user.mobile;
        if (remember.checked) localStorage.rememberMobile = mobile.value;
        location.href = "dashboard.html";
    };
});