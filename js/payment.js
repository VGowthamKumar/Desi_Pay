document.addEventListener("DOMContentLoaded", () => {

    const currentMobile = sessionStorage.getItem("currentUser");

    if (!currentMobile) {
        location.href = "index.html";
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const sender = users.find(user => user.mobile === currentMobile);

    if (!sender) {
        alert("User not found!");
        location.href = "index.html";
        return;
    }


    // ========================================
    // SELECT HTML ELEMENTS
    // ========================================

    const searchInput = document.querySelector('input[type="search"]');

    const recipientInput = document.querySelectorAll("input")[1];

    const amountInput = document.querySelectorAll("input")[2];

    const noteInput = document.querySelector("textarea");

    const payButton = document.querySelector(".pay");

    const successCard = document.querySelector(".success");

    const doneButton = document.querySelector(".success button");


    // ========================================
    // PAYMENT SUMMARY ELEMENTS
    // ========================================

    const summaryParagraphs = document.querySelectorAll(".summary .card:first-child p");

    const summaryRecipient = summaryParagraphs[0].querySelector("span");

    const summaryBank = summaryParagraphs[2].querySelector("span");

    const summaryTotal = document.querySelector(".summary .card:first-child h2 span");


    // ========================================
    // DEFAULT PAYMENT SUMMARY
    // ========================================

    summaryRecipient.textContent = "Not Selected";

    summaryBank.textContent = sender.bank || "SBI";

    summaryTotal.textContent = "₹0";


    // ========================================
    // CONTACT SELECTION
    // ========================================

    document.querySelectorAll(".contact button").forEach(button => {

        button.addEventListener("click", () => {

            const contact = button.closest(".contact");

            const contactName = contact.querySelector("b").textContent;

            recipientInput.value = contactName;


            // Update Payment Summary

            summaryRecipient.textContent = contactName;

        });

    });


    // ========================================
    // SEARCH CONTACTS
    // ========================================

    searchInput.addEventListener("input", () => {

        const searchValue = searchInput.value.toLowerCase();

        document.querySelectorAll(".contact").forEach(contact => {

            const contactText = contact.innerText.toLowerCase();

            if (contactText.includes(searchValue)) {

                contact.style.display = "flex";

            } else {

                contact.style.display = "none";

            }

        });

    });


    // ========================================
    // UPDATE PAYMENT SUMMARY AMOUNT
    // ========================================

    amountInput.addEventListener("input", () => {

        const amount = Number(amountInput.value);

        if (amount > 0) {

            summaryTotal.textContent =
                "₹" + amount.toLocaleString("en-IN");

        } else {

            summaryTotal.textContent = "₹0";

        }

    });


    // ========================================
    // PAY NOW BUTTON
    // ========================================

    payButton.addEventListener("click", () => {

        const recipient = recipientInput.value.trim();

        const amount = Number(amountInput.value);

        const note = noteInput.value.trim();


        // Recipient Validation

        if (recipient === "") {

            alert("Please select a contact.");

            return;

        }


        // Amount Validation

        if (isNaN(amount) || amount <= 0) {

            alert("Enter a valid amount.");

            return;

        }


        // Balance Validation

        if (amount > sender.balance) {

            alert("Insufficient Balance.");

            return;

        }


        // ========================================
        // CREATE TRANSACTION DETAILS
        // ========================================

        const transactionId = "DP" + Date.now();

        const transactionDate = new Date().toLocaleString();


        // ========================================
        // DEDUCT BALANCE
        // ========================================

        sender.balance -= amount;


        // ========================================
        // SAVE TRANSACTION
        // ========================================

        sender.transactions.unshift({

            txnId: transactionId,

            name: recipient,

            type: "Sent",

            amount: amount,

            status: "Success",

            note: note,

            date: transactionDate

        });


        // ========================================
        // SAVE USERS TO LOCAL STORAGE
        // ========================================

        localStorage.setItem(
            "users",
            JSON.stringify(users)
        );


        // ========================================
        // UPDATE SUMMARY ONE FINAL TIME
        // ========================================

        summaryRecipient.textContent = recipient;

        summaryTotal.textContent =
            "₹" + amount.toLocaleString("en-IN");


        // ========================================
        // HIDE PAYMENT FORM
        // ========================================

        document.querySelector(".grid").style.display = "none";


        // ========================================
        // SHOW SUCCESS CARD
        // ========================================

        successCard.querySelector("h3").textContent =
            "Payment Successful";


        successCard.querySelector("p").innerHTML = `

            <strong>
                ₹${amount.toLocaleString("en-IN")}
            </strong>

            sent to

            <strong>
                ${recipient}
            </strong>

            <br><br>

            Transaction ID : ${transactionId}

            <br><br>

            ${transactionDate}

        `;


        successCard.classList.add("show");

    });


    // ========================================
    // DONE BUTTON
    // ========================================

    doneButton.addEventListener("click", () => {

        location.href = "dashboard.html";

    });

});