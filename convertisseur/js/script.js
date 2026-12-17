const category = document.getElementById("category");
const value = document.getElementById("value");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");
const result = document.getElementById("result");
const errorMessage = document.getElementById("errorMessage");

const units = {
    length: ["mm", "cm", "m", "km"],
    mass: ["mg", "g", "kg", "t"],
    temperature: ["C", "F", "K"]
};

// Facteurs de conversion vers l'unité de base
const factors = {
    length: {
        mm: 0.001,
        cm: 0.01,
        m: 1,
        km: 1000
    },

    mass: {
        mg: 0.001,
        g: 1,
        kg: 1000,
        t: 1000000
    }
};

// Remplir les listes des unités
function updateUnits() {
    const selectedCategory = category.value;

    fromUnit.innerHTML = "";
    toUnit.innerHTML = "";

    units[selectedCategory].forEach(function (unit) {
        const option1 = document.createElement("option");
        option1.value = unit;
        option1.textContent = unit;

        const option2 = document.createElement("option");
        option2.value = unit;
        option2.textContent = unit;

        fromUnit.appendChild(option1);
        toUnit.appendChild(option2);
    });

    if (toUnit.options.length > 1) {
        toUnit.selectedIndex = 1;
    }

    result.textContent = "---";
    errorMessage.textContent = "";
}

// Convertir la température
function convertTemperature(number, from, to) {
    let celsius;

    if (from === "C") {
        celsius = number;
    } else if (from === "F") {
        celsius = (number - 32) * 5 / 9;
    } else {
        celsius = number - 273.15;
    }

    if (to === "C") {
        return celsius;
    } else if (to === "F") {
        return celsius * 9 / 5 + 32;
    } else {
        return celsius + 273.15;
    }
}

// Effectuer la conversion
function convert() {
    const number = value.value.trim();
    const from = fromUnit.value;
    const to = toUnit.value;

    if (number === "" || !Number.isFinite(Number(number))) {
        result.textContent = "---";
        errorMessage.textContent = "Veuillez saisir une valeur numérique.";
        return;
    }

    const amount = Number(number);
    let converted;

    if (category.value === "temperature") {
        if (from === "K" && amount < 0) {
            errorMessage.textContent = "Une température en Kelvin ne peut pas être négative.";
            result.textContent = "---";
            return;
        }

        converted = convertTemperature(amount, from, to);
    } else {
        converted = amount * factors[category.value][from]
            / factors[category.value][to];
    }

    if (!Number.isFinite(converted)) {
        errorMessage.textContent = "Conversion impossible.";
        result.textContent = "---";
        return;
    }

    errorMessage.textContent = "";
    result.textContent = converted.toFixed(4).replace(/\.?0+$/, "") + " " + to;
}

// Changer les unités selon la catégorie
category.addEventListener("change", updateUnits);

// Bouton convertir
document.getElementById("convertButton").addEventListener("click", convert);

// Inverser les unités
document.getElementById("swapButton").addEventListener("click", function () {
    const temporary = fromUnit.value;

    fromUnit.value = toUnit.value;
    toUnit.value = temporary;

    convert();
});

// Initialisation
updateUnits();
