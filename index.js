// Get references to the DOM elements
const button = document.querySelector('.start-btn');
const output = document.getElementById('output');

button.addEventListener("click", function () {
    // Read and convert input values once
    const person = Number(document.getElementById('person').value);
    const amount = Number(document.getElementById('amount').value);
    const percentage = Number(document.getElementById('percentage').value);

    // Validate inputs
    if (!Number.isFinite(amount) || amount <= 0 || !Number.isInteger(person) || person < 1) {
        output.textContent = 'Please enter a valid bill amount and number of people.';
        return;
    }

    // Calculate total with tip, then split per person
    const totalWithTip = amount + (amount * percentage) / 100;
    const finalAmount = totalWithTip / person;

    output.textContent = "Everyone pays ₹" + finalAmount.toFixed(2);
});