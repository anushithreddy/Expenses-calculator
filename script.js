let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function updateUI() {
  let list = document.getElementById("list");
  list.innerHTML = "";

  let income = 0, expense = 0;

  transactions.forEach((t, index) => {
    let li = document.createElement("li");
    li.className = t.amount > 0 ? "plus" : "minus";

    li.innerHTML = `
      ${t.text} 
      ₹${t.amount}
      <button onclick="deleteTransaction(${index})">x</button>
    `;

    list.appendChild(li);

    if (t.amount > 0) income += t.amount;
    else expense += t.amount;
  });

  document.getElementById("income").textContent = "₹" + income;
  document.getElementById("expense").textContent = "₹" + Math.abs(expense);
  document.getElementById("balance").textContent = "₹" + (income + expense);

  localStorage.setItem("transactions", JSON.stringify(transactions));
}

function addTransaction() {
  let text = document.getElementById("text").value;
  let amount = +document.getElementById("amount").value;

  if (text === "" || amount === 0) return;

  transactions.push({ text, amount });

  document.getElementById("text").value = "";
  document.getElementById("amount").value = "";

  updateUI();
}

function deleteTransaction(index) {
  transactions.splice(index, 1);
  updateUI();
}

updateUI();