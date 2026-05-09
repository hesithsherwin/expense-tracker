let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

displayExpenses();

function addExpense() {

  const title = document.getElementById("title").value;
  const amount = document.getElementById("amount").value;

  if(title === "" || amount === "") {
    alert("Please fill all fields");
    return;
  }

  const expense = {
    id: Date.now(),
    title: title,
    amount: Number(amount)
  };

  expenses.push(expense);

  saveExpenses();

  document.getElementById("title").value = "";
  document.getElementById("amount").value = "";

  displayExpenses();
}

function displayExpenses() {

  const expenseList = document.getElementById("expense-list");

  expenseList.innerHTML = "";

  let total = 0;

  expenses.forEach(expense => {

    total += expense.amount;

    expenseList.innerHTML += `
      <div class="expense-item">

        <div>
          <strong>${expense.title}</strong>
          <p>Rs. ${expense.amount}</p>
        </div>

        <button class="delete-btn"
          onclick="deleteExpense(${expense.id})">
          Delete
        </button>

      </div>
    `;
  });

  document.getElementById("total").innerText =
    `Rs. ${total}`;
}

function deleteExpense(id) {

  expenses = expenses.filter(
    expense => expense.id !== id
  );

  saveExpenses();

  displayExpenses();
}

function saveExpenses() {

  localStorage.setItem(
    "expenses",
    JSON.stringify(expenses)
  );
}