

    const temperatureInput = document.getElementById("temperature");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");
const convertBtn = document.getElementById("convertBtn");
const resetBtn = document.getElementById("resetBtn");
const result = document.getElementById("result");

// Convert the entered temperature to Celsius
function toCelsius(value, unit) {

    if (unit === "Celsius") {
        return value;
    }

    if (unit === "Fahrenheit") {
        return (value - 32) * 5 / 9;
    }

    if (unit === "Kelvin") {
        return value - 273.15;
    }
}

// Convert Celsius to the selected unit
function fromCelsius(value, unit) {

    if (unit === "Celsius") {
        return value;
    }

    if (unit === "Fahrenheit") {
        return (value * 9 / 5) + 32;
    }

    if (unit === "Kelvin") {
        return value + 273.15;
    }
}

// Get unit symbol
function getSymbol(unit) {

    if (unit === "Celsius") return "°C";
    if (unit === "Fahrenheit") return "°F";
    if (unit === "Kelvin") return "K";

}

// Conversion button
convertBtn.addEventListener("click", function () {

    const value = temperatureInput.value.trim();
    const temperature = Number(value);

    // Validate empty input
    if (value === "") {
        result.textContent = "Please enter a temperature.";
        return;
    }

    // Validate numeric input
    if (!Number.isFinite(temperature)) {
        result.textContent = "Please enter a valid numeric value.";
        return;
    }

    const from = fromUnit.value;
    const to = toUnit.value;

    // Temperatures below absolute zero are invalid
    if (
        (from === "Celsius" && temperature < -273.15) ||
        (from === "Fahrenheit" && temperature < -459.67) ||
        (from === "Kelvin" && temperature < 0)
    ) {
        result.textContent =
            "Invalid temperature! Temperature cannot be below absolute zero.";
        return;
    }

    // Convert the temperature
    const celsiusValue = toCelsius(temperature, from);
    const convertedValue = fromCelsius(celsiusValue, to);

    // Display result
    result.textContent =
        `${temperature} ${getSymbol(from)} = ${convertedValue.toFixed(2)} ${getSymbol(to)}`;

});

// Reset button
resetBtn.addEventListener("click", function () {

    temperatureInput.value = "";
    fromUnit.value = "Celsius";
    toUnit.value = "Fahrenheit";

    result.textContent =
        "Your converted temperature will appear here.";

});

