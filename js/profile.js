document.addEventListener("DOMContentLoaded", () => {

    const currentMobile = sessionStorage.getItem("currentUser");

    if (!currentMobile) {
        location.href = "index.html";
        return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(u => u.mobile === currentMobile);

    if (!user) {
        location.href = "index.html";
        return;
    }

    // PROFILE CARD

    document.querySelector(".avatar-lg").textContent =
        user.first.charAt(0).toUpperCase();

    document.querySelector(".avatar-sm").textContent =
        user.first.charAt(0).toUpperCase();

    document.querySelector(".profile-card h2").textContent =
        `${user.first} ${user.last}`;

    document.querySelector(".profile-card p").textContent =
        user.email;

    // STATS

    const stats = document.querySelectorAll(".stats h3");

    stats[0].textContent = user.transactions.length;

    stats[1].textContent =
        "₹" + user.balance.toLocaleString("en-IN");

    stats[2].textContent = "1";

    // FORM

    const inputs = document.querySelectorAll(".details input");

    inputs[0].value = user.first;

    inputs[1].value = user.last;

    inputs[2].value = user.mobile;

    inputs[3].value = user.email;

    inputs[4].value = user.upi;

    inputs[5].value = "Anantapur";

    document.querySelector("textarea").value =
        user.address || "";

    // SAVE

    document.querySelector(".save").onclick = () => {

        user.first = inputs[0].value.trim();

        user.last = inputs[1].value.trim();

        user.mobile = inputs[2].value.trim();

        user.email = inputs[3].value.trim();

        user.upi = inputs[4].value.trim();

        user.address =
            document.querySelector("textarea").value.trim();

        localStorage.setItem(
            "users",
            JSON.stringify(users)
        );

        alert("Profile Updated Successfully");

        location.reload();

    };

    // CANCEL

    document.querySelector(".cancel").onclick = () => {

        location.reload();

    };

    // LOGOUT

    document.querySelector(".logout").onclick = () => {

        if (confirm("Logout from DesiPay?")) {

            sessionStorage.removeItem("currentUser");

            location.href = "index.html";

        }

    };

});