function getBalanceValue() {
    const balanceText = document.getElementById("balance").innerText;
    return parseInt(balanceText.replace(/\D/g, '')) || 0;
}

function showMessage(msg) {
    document.getElementById("message").innerText = msg;
}

function clearMessage() {
    document.getElementById("message").innerText = "";
}

function credit() {
    const amountInput = document.getElementById("amount").value;
    const balanceEl = document.getElementById("balance");

    if (amountInput === "") {
        showMessage("Please enter amount.");
        return;
    }

    const amount = parseInt(amountInput);
    if (isNaN(amount) || amount <= 0) {
        showMessage("Please enter amount greater than 0");
        return;
    }

    const newBalance = getBalanceValue() + amount;
    balanceEl.innerHTML = "Your Account Balance is : Rs." + newBalance;
    clearMessage();
}

function debit() {
    const amountInput = document.getElementById("amount").value;
    const balanceEl = document.getElementById("balance");

    if (amountInput === "") {
        showMessage("Please enter amount.");
        return;
    }

    const amount = parseInt(amountInput);
    if (isNaN(amount) || amount <= 0) {
        showMessage("Please enter amount greater than 0");
        return;
    }

    const currentBalance = getBalanceValue();
    if (amount > currentBalance) {
        showMessage("You don't have balance. Please enter lesser amount.");
        return;
    }

    const newBalance = currentBalance - amount;
    balanceEl.innerHTML = "Your Account Balance is : Rs." + newBalance;
    clearMessage();
}
