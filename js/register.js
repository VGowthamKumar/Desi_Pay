document.addEventListener("DOMContentLoaded", () => {
    const btn = document.querySelector("button");
    btn.onclick = () => {
        const inputs = [...document.querySelectorAll("input")];
        const values = inputs.map(i => i.value.trim());
        if (values.some(v => !v)) {
             alert("Fill all fields");
              return; 
            }
        if (values[5] !== values[6]) { 
            alert("Passwords do not match");
             return; 
            }
        let users = JSON.parse(localStorage.getItem("users") || "[]");
        users.push({

            first: values[0],

            last: values[1],

            mobile: values[2],

            email: values[3],

            upi: values[4],

            bank: document.querySelector("select").value,

            address: document.querySelector("textarea").value.trim(),

            password: values[6],

            balance: 25000,

            transactions: []

        });
        localStorage.setItem("users", JSON.stringify(users));
        alert("Registered");
        location.href = "index.html";
    };
});