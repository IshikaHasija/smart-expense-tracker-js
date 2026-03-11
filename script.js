const nameInput = document.getElementById("expense-name");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const addBtn = document.getElementById("AddBtn");
const expenseList = document.getElementById("list");
const totalAmount = document.getElementById("totalAmount");
const balance = document.getElementById("balance");
const moneyPlus = document.getElementById("money-plus");
const moneyMinus = document.getElementById("money-minus");

let expenses = localStorage.getItem('expenses') ? JSON.parse(localStorage.getItem('expenses')) : [];

addBtn.addEventListener("click", function (e) {
    e.preventDefault();
    addExpense();
});

function addExpense() {

    const name = nameInput.value.trim();
    const amount = amountInput.value.trim();
    const type = typeInput.value;

    if (name === "" || amount === "") {
        alert("Please enter expense name and amount");
        return;
    }

    let finalAmount = Math.abs(Number(amount));
    if (type === 'expense') {
        finalAmount = -finalAmount;
    }

    const expense = {
        id: Date.now(),
        name: name,
        amount: finalAmount
    };

    expenses.push(expense);
    updateLocalStorage();

    nameInput.value = "";
    amountInput.value = "";

    displayExpenses();
}

function displayExpenses() {

    expenseList.innerHTML = "";

    expenses.forEach((item) => {

        const li = document.createElement("li");
        const sign = item.amount < 0 ? "-" : "+";

        li.classList.add(item.amount < 0 ? "minus" : "plus");

        li.innerHTML = `
            ${item.name} <span>${sign}₹${Math.abs(item.amount)}</span>
        `;
        const dltBtn = document.createElement("button");
        dltBtn.classList.add("delete-btn");
        dltBtn.innerText = "x";
        dltBtn.addEventListener("click", () => deleteExpense(item.id));

        li.appendChild(dltBtn);
        expenseList.appendChild(li);
    });

    calculateTotal();
}

function calculateTotal() {

    let total = 0;
    let income = 0;
    let expense = 0;

    expenses.forEach((item) => {
        total += item.amount;
        if (item.amount > 0) {
            income += item.amount;
        } else {
            expense += item.amount;
        }
    });

    totalAmount.innerText = `Total: ₹${total}`;
    balance.innerText = `₹${total.toFixed(2)}`;
    moneyPlus.innerText = `+₹${income.toFixed(2)}`;
    moneyMinus.innerText = `-₹${Math.abs(expense).toFixed(2)}`;

}

function deleteExpense(id) {

    expenses = expenses.filter((item) => item.id !== id);
    updateLocalStorage();

    displayExpenses();
}


function updateLocalStorage() {
    localStorage.setItem('expenses', JSON.stringify(expenses));
}

displayExpenses();