document.addEventListener("DOMContentLoaded", () => {

    const currentMobile = sessionStorage.getItem("currentUser");

    if (!currentMobile) {
        location.href = "index.html";
        return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const currentUser = users.find(user => user.mobile === currentMobile);

    if (!currentUser) {
        location.href = "index.html";
        return;
    }

    // USER DETAILS

    const heading = document.querySelector("header h1");
    heading.textContent = `Hello, ${currentUser.first} 👋`;

    const avatar = document.querySelector(".avatar");
    avatar.textContent = currentUser.first.charAt(0).toUpperCase();

    const balanceHeading = document.querySelector(".balance h2");
    balanceHeading.textContent =
        "₹ " + currentUser.balance.toLocaleString("en-IN", {
            minimumFractionDigits: 2
        });

    document.querySelector(".balance span").textContent =
        "UPI : " + currentUser.upi;

    // TRANSACTION STATS

    let totalSent = 0;
    let totalReceived = 0;

    currentUser.transactions.forEach(txn => {

        if (txn.type === "Sent") {
            totalSent += txn.amount;
        }

        if (txn.type === "Received") {
            totalReceived += txn.amount;
        }

    });

    const stats = document.querySelectorAll(".stat strong");

    stats[0].textContent = "₹" + totalSent.toLocaleString();

    stats[1].textContent = "₹" + totalReceived.toLocaleString();

    stats[2].textContent = currentUser.transactions.length;

    // RECENT TRANSACTIONS

    const table = document.querySelector("table");

    table.innerHTML = `
        <tr>
            <th>Name</th>
            <th>Type</th>
            <th>Amount</th>
            <th>Status</th>
        </tr>
    `;

    currentUser.transactions
        .slice(0, 5)
        .forEach(txn => {

            table.innerHTML += `
            <tr>
                <td>${txn.name}</td>
                <td>${txn.type}</td>

                <td class="${txn.type === "Sent" ? "red" : "green"}">
                    ${txn.type === "Sent" ? "-" : "+"}₹${txn.amount}
                </td>

                <td>
                    <span class="ok">${txn.status}</span>
                </td>
            </tr>
        `;

        });

    // ADD MONEY

    const addMoneyBtn = document.querySelector(".balance button");

    addMoneyBtn.onclick = () => {

        const amount = Number(prompt("Enter amount"));

        if (isNaN(amount) || amount <= 0) {
            alert("Invalid Amount");
            return;
        }

        currentUser.balance += amount;

        currentUser.transactions.unshift({

            txnId: "DP" + Date.now(),

            name: "Self",

            type: "Received",

            amount,

            status: "Success",

            date: new Date().toLocaleString()

        });

        localStorage.setItem("users", JSON.stringify(users));

        location.reload();

    };

});