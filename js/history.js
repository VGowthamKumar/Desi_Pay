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

    const list = document.querySelector(".list");
    const search = document.querySelector('input[type="search"]');
    const filter = document.querySelector("select");
    const exportBtn = document.querySelector("button");

    let transactions = [...user.transactions];

    function updateSummary(data) {

        let sent = 0;
        let received = 0;

        data.forEach(txn => {

            if (txn.type === "Sent")
                sent += txn.amount;

            if (txn.type === "Received")
                received += txn.amount;

        });

        const boxes = document.querySelectorAll(".box h2");

        boxes[0].textContent =
            "₹" + sent.toLocaleString("en-IN");

        boxes[1].textContent =
            "₹" + received.toLocaleString("en-IN");

        boxes[2].textContent = data.length;

    }

    function render(data) {

        list.innerHTML = "";

        if (data.length === 0) {

            list.innerHTML = `
                <div style="padding:40px;text-align:center">
                    <h3>No Transactions Found</h3>
                </div>
            `;

            updateSummary([]);

            return;
        }

        data.forEach(txn => {

            const card = document.createElement("div");

            card.className = "item";

            card.innerHTML = `

                <div class="icon ${txn.type==="Sent"?"sent":"recv"}">
                    ${txn.type==="Sent"?"↑":"↓"}
                </div>

                <div class="info">

                    <h3>

                        ${txn.type==="Sent"
                        ?`Sent to ${txn.name}`
                        :`Received from ${txn.name}`}

                    </h3>

                    <p>

                        ${txn.txnId}

                        •

                        ${txn.date}

                    </p>

                </div>

                <div class="amount ${txn.type==="Sent"?"red":"green"}">

                    ${txn.type==="Sent"?"-":"+"}

                    ₹${txn.amount}

                </div>

                <div class="status success">

                    ${txn.status}

                </div>

            `;

            list.appendChild(card);

        });

        updateSummary(data);

    }

    render(transactions);

    search.oninput = () => {

        applyFilters();

    };

    filter.onchange = () => {

        applyFilters();

    };

    function applyFilters() {

        const keyword = search.value.toLowerCase();

        const type = filter.value;

        let filtered = [...transactions];

        if (type !== "All Transactions") {

            filtered = filtered.filter(t => t.type === type);

        }

        if (keyword) {

            filtered = filtered.filter(t =>

                t.name.toLowerCase().includes(keyword) ||

                t.txnId.toLowerCase().includes(keyword)

            );

        }

        render(filtered);

    }

    exportBtn.onclick = () => {

        let csv =
            "Txn ID,Name,Type,Amount,Status,Date\n";

        transactions.forEach(txn => {

            csv +=
`${txn.txnId},
${txn.name},
${txn.type},
${txn.amount},
${txn.status},
${txn.date}\n`;

        });

        const blob = new Blob([csv], {
            type: "text/csv"
        });

        const a = document.createElement("a");

        a.href = URL.createObjectURL(blob);

        a.download = "TransactionHistory.csv";

        a.click();

    };

});