document.getElementById('calculate').addEventListener('click', () => {
    const bill = parseFloat(document.getElementById('bill').value);
    const tipPercent = parseFloat(document.getElementById('tip').value) || 0;
    const people = parseInt(document.getElementById('people').value) || 1;
    if (isNaN(bill) || bill <= 0) {
        alert('Please enter a valid bill amount.');
        return;
    }
    if (people <= 0) {
        alert('Number of people must be at least 1.');
        return;
    }
    const totalTip = bill * (tipPercent / 100);
    const totalBill = bill + totalTip;

    const tipPerPerson = totalTip / people;
    const totalPerPerson = totalBill / people;
    document.getElementById('tip-amount').innerText = `$${tipPerPerson.toFixed(2)}`;
    document.getElementById('total-amount').innerText = `$${totalPerPerson.toFixed(2)}`;
});