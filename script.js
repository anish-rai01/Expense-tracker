let totalIncome = 0;
let totalExpense = 0;

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("loginBtn").addEventListener("click", login);
    document.getElementById("addBtn").addEventListener("click", addExpense);
});

function login() {
    const user = document.getElementById("username").value.trim();
    const pass = document.getElementById("password").value.trim();

    if (!user || !pass) {
        alert("Username and Password required");
        return;
    }

    if (pass.length < 6 || !/[a-zA-Z]/.test(pass) || !/[0-9]/.test(pass)) {
        alert("Password must contain letters, numbers & be 6+ chars");
        return;
    }

    document.getElementById("loginPage").style.display = "none";
    document.getElementById("expensePage").style.display = "block";
}

function addExpense() {
    const name = document.getElementById("ename").value.trim();
    const amountValue = document.getElementById("amount").value;
    const type = document.getElementById("type").value;

    if (!name || !amountValue) {
        alert("Please fill all fields");
        return;
    }

    const amount = Number(amountValue);
    const li = document.createElement("li");
    li.textContent = `${name} : ₹ ${amount}`;

    if (type === "income") {
        totalIncome += amount;
        li.style.borderLeftColor = "blue";
    } else {
        totalExpense += amount;
        li.style.borderLeftColor = "red";
    }

    document.getElementById("list").appendChild(li);

    document.getElementById("income").textContent = totalIncome;
    document.getElementById("expense").textContent = totalExpense;
    document.getElementById("balance").textContent = totalIncome - totalExpense;

    document.getElementById("ename").value = "";
    document.getElementById("amount").value = "";
}