const defaultUsers = [
    {
        first: "Banu",
        last: "",
        mobile: "9000000001",
        upi: "banu@desipay",
        bank: "HDFC",
        email: "banu@gmail.com",
        password: "123456",
        balance: 25000,
        transactions: []
    },
    {
        first: "Adarsh",
        last: "",
        mobile: "9000000002",
        upi: "adarsh@desipay",
        bank: "ICICI",
        email: "adarsh@gmail.com",
        password: "123456",
        balance: 26000,
        transactions: []
    },
    {
        first: "Gowtham",
        last: "",
        mobile: "9000000003",
        upi: "gowtham@desipay",
        bank: "SBI",
        email: "gowtham@gmail.com",
        password: "123456",
        balance: 27000,
        transactions: []
    }
];

let users = JSON.parse(localStorage.getItem("users")) || [];

defaultUsers.forEach(user => {

    if (!users.some(u => u.mobile === user.mobile)) {

        users.push(user);

    }

});

localStorage.setItem("users", JSON.stringify(users));