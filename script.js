let cards = [];
const resultDiv = document.getElementById('result');
const optionInput = document.getElementById('optionInput');
const addOptionBtn = document.getElementById('addOptionBtn');
const spinButton = document.getElementById('spinButton');

addOptionBtn.addEventListener('click', () => {
    const option = optionInput.value.trim();
    if (option !== '') {
        cards.push(option); // Add option to the cards array
        optionInput.value = ''; // Clear input
    }
});

spinButton.addEventListener('click', () => {
    if (cards.length === 0) {
        alert('Please add options to select.');
        return;
    }

    // Generate a random index to pick an option
    const randomIndex = Math.floor(Math.random() * cards.length);
    resultDiv.textContent = `Selected Option: ${cards[randomIndex]}`;
});