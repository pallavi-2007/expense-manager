let nameInput = document.querySelector(".text");
let amountInput = document.querySelector(".tex");
let button = document.querySelector("button");
let history = document.querySelector(".history");
let total = document.querySelector(".total");

let totalAmount = 0;

button.addEventListener("click", function () {

    const name = nameInput.value;
    const amount = amountInput.value;

    if (name === "" || amount === "") {
        alert("Please enter both fields");
        return;
    }

    totalAmount += Number(amount);
    total.textContent = totalAmount;

    let transaction = document.createElement("div");

    transaction.style.display = "flex";
    transaction.style.justifyContent = "center";
    transaction.style.alignItems = "center";
    transaction.style.gap = "320px";
    transaction.style.left = "-31px";
    transaction.style.position = "relative";
    transaction.style.width = "100%";
    transaction.style.height = "25px";

    transaction.innerHTML = `
        <span>${name}</span>
        <span>${amount}</span>
    `;

    history.appendChild(transaction);

    nameInput.value = "";
    amountInput.value = "";
});