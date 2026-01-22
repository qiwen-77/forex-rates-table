const API_URL = "https://api.apilayer.com/fixer/latest";
const API_KEY = "9sOx2d1gWYZrKY0uD4hCbOMIQzLcL4KQ";

const tableBody = document.querySelector("#forex-table tbody");
const errorMessage = document.getElementById("error-message");

function isEvenNumber(value) {
    return Math.floor(value) % 2 === 0;
}

async function fetchForexRates() {
    try {
        const response = await fetch(API_URL, {
            method: "GET",
            headers: {
                "apikey": API_KEY
            }
        });

        if (!response.ok) {
            throw new Error("Failed to fetch data from API");
        }

        const data = await response.json();

        // Original rates
        const originalRates = data.rates;

        // Adjusted rates (+10.0002)
        const adjustedRates = {};
        for (const currency in originalRates) {
            adjustedRates[currency] = originalRates[currency] + 10.0002;
        }

        renderTable(originalRates, adjustedRates);

    } catch (error) {
        errorMessage.textContent = "Error loading forex data. Please try again later.";
        console.error(error);
    }
}

function renderTable(originalRates, adjustedRates) {
    tableBody.innerHTML = "";

    for (const currency in originalRates) {
        const originalValue = originalRates[currency];
        const adjustedValue = adjustedRates[currency];

        const row = document.createElement("tr");

        const currencyCell = document.createElement("td");
        currencyCell.textContent = currency;
        currencyCell.classList.add("currency");

        const originalCell = document.createElement("td");
        originalCell.textContent = originalValue.toFixed(4);

        const adjustedCell = document.createElement("td");
        adjustedCell.textContent = adjustedValue.toFixed(4);

        // Red border rules
        if (
            isEvenNumber(originalValue) ||
            isEvenNumber(adjustedValue) ||
            currency === "HKD"
        ) {
            originalCell.classList.add("red-border");
            adjustedCell.classList.add("red-border");
        }

        row.appendChild(currencyCell);
        row.appendChild(originalCell);
        row.appendChild(adjustedCell);

        tableBody.appendChild(row);
    }
}

// Application start
fetchForexRates();