function credit() {
    var entered_amount_e1 = document.getElementById("amount").value;
    var current_balance_e1 = document.getElementById("balance");
    var currentBalance = parseInt(current_balance_e1.innerText.replace(/\D/g, '')) || 0;
    var account_balance = currentBalance + parseInt(entered_amount_e1);
    current_balance_e1.innerHTML = "Your Account Balance is : Rs." + account_balance;
}

function debit() {
    var entered_amount_e1 = document.getElementById("amount").value;
    var current_balance_e1 = document.getElementById("balance");
    var currentBalance = parseInt(current_balance_e1.innerText.replace(/\D/g, '')) || 0;
    var account_balance = currentBalance - parseInt(entered_amount_e1);
    current_balance_e1.innerHTML = "Your Account Balance is : Rs." + account_balance;
}