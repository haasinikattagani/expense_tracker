// 1. Select HTML elements
const form = document.getElementById("transaction-form");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeSelect = document.getElementById("type");
const categorySelect = document.getElementById("category");
const list = document.getElementById("transaction-list");
const emptyMessage = document.getElementById("empty-message");
const incomeText = document.getElementById("total-income");
const expenseText = document.getElementById("total-expense");
const balanceText = document.getElementById("balance");

const categories = {
  income: ["Salary", "Business", "Gift", "Other"],
  expense: ["Food", "Travel", "Shopping", "Bills", "Entertainment", "Other"]
};


let transactions = JSON.parse(localStorage.getItem("transactions")) || [];


function updateCategories() {
  const selectedType = typeSelect.value;
  categorySelect.innerHTML = "";

  for (const name of categories[selectedType]) {
    const option = document.createElement("option");
    option.value = name;
    option.textContent = name;
    categorySelect.appendChild(option);
  }
}


function saveTransactions() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}


function formatMoney(amount) {
  if (amount < 0) {
    return "-₹" + Math.abs(amount).toFixed(2);
  }
  return "₹" + amount.toFixed(2);
}

function updateSummary() {
  let income = 0;
  let expense = 0;

  for (const item of transactions) {
    if (item.type === "income") {
      income = income + item.amount;
    } else {
      expense = expense + item.amount;
    }
  }

  const balance = Math.round((income - expense) * 100) / 100;

  incomeText.textContent = formatMoney(income);
  expenseText.textContent = formatMoney(expense);
  balanceText.textContent = formatMoney(balance);
}

function showTransactions() {
  list.innerHTML = "";

  if (transactions.length === 0) {
    emptyMessage.style.display = "block";
  } else {
    emptyMessage.style.display = "none";
  }

  // Loop backwards so the newest appears first
  for (let i = transactions.length - 1; i >= 0; i--) {
    const item = transactions[i];

    const li = document.createElement("li");
    li.className = item.type;

    const details = document.createElement("span");
    details.textContent =
      item.description + " (" + item.category + ") - " + item.date;

    const right = document.createElement("span");
    const sign = item.type === "income" ? "+" : "-";
    right.textContent = sign + formatMoney(item.amount);

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-btn";
    deleteButton.addEventListener("click", function () {
      deleteTransaction(item.id);
    });

    right.appendChild(deleteButton);
    li.appendChild(details);
    li.appendChild(right);
    list.appendChild(li);
  }
}

function addTransaction(event) {
  event.preventDefault();

  const description = descriptionInput.value.trim();
  const amount = Number(amountInput.value);

  if (description === "" || amount <= 0) {
    alert("Please enter a description and an amount above 0.");
    return;
  }

  const transaction = {
    id: Date.now(),
    description: description,
    amount: amount,
    type: typeSelect.value,
    category: categorySelect.value,
    date: new Date().toLocaleDateString("en-IN")
  };

  transactions.push(transaction);
  saveTransactions();
  updateSummary();
  showTransactions();

  form.reset();
  updateCategories();
}

function deleteTransaction(id) {
  transactions = transactions.filter(function (item) {
    return item.id !== id;
  });

  saveTransactions();
  updateSummary();
  showTransactions();
}

form.addEventListener("submit", addTransaction);
typeSelect.addEventListener("change", updateCategories);

updateCategories();
updateSummary();
showTransactions();