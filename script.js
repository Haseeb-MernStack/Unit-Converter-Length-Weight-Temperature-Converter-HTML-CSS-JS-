// Unit definitions
const units = {
    length: {
        base: "m",
        map: {
            km: 1000,
            m: 1,
            cm: 0.01,
            mm: 0.001,
            mi: 1609.344,
            yd: 0.9144,
            ft: 0.3048,
            in: 0.0254
        }
    },
    weight: {
        base: "kg",
        map: {
            t: 1000,
            kg: 1,
            g: 0.001,
            mg: 0.000001,
            lb: 0.45359237,
            oz: 0.028349523125
        }
    },
    temperature: {
        units: ["C", "F", "K"]
    }
};

// DOM elements
const typeEl = document.getElementById("type");
const fromEl = document.getElementById("fromUnit");
const toEl = document.getElementById("toUnit");
const valueEl = document.getElementById("value");
const resultEl = document.getElementById("result");

// Populate units
function populateUnits(type) {
    fromEl.innerHTML = "";
    toEl.innerHTML = "";

    if (type === "temperature") {
        units.temperature.units.forEach(u => {
            fromEl.append(new Option(u, u));
            toEl.append(new Option(u, u));
        });
    } else {
        const map = units[type].map;
        Object.keys(map).forEach(u => {
            fromEl.append(new Option(u, u));
            toEl.append(new Option(u, u));
        });
    }

    fromEl.value = type === "length" ? "km" : type === "weight" ? "kg" : "C";
    toEl.value = type === "length" ? "m" : type === "weight" ? "lb" : "F";
}

// Temperature conversion helpers
function tempToKelvin(v, unit) {
    v = Number(v);
    if (unit === "C") return v + 273.15;
    if (unit === "F") return (v - 32) * 5 / 9 + 273.15;
    if (unit === "K") return v;
}

function kelvinToTarget(k, unit) {
    if (unit === "C") return k - 273.15;
    if (unit === "F") return (k - 273.15) * 9 / 5 + 32;
    if (unit === "K") return k;
}

// Convert values
function convert(type, from, to, value) {
    if (value === "" || isNaN(Number(value))) return null;
    const v = Number(value);

    if (type === "temperature") {
        const k = tempToKelvin(v, from);
        return kelvinToTarget(k, to);
    } else {
        const map = units[type].map;
        const baseVal = v * map[from];
        return baseVal / map[to];
    }
}

// Update UI
function update() {
    const type = typeEl.value;
    const from = fromEl.value;
    const to = toEl.value;
    const val = valueEl.value.trim();

    if (val === "") {
        resultEl.textContent = "—";
        return;
    }

    const result = convert(type, from, to, val);
    if (result === null || isNaN(result)) {
        resultEl.textContent = "Invalid input";
        return;
    }

    const formatted = Math.abs(result) < 0.0001 || Math.abs(result) > 1e6
        ? result.toExponential(6)
        : Number(result.toFixed(6));

    resultEl.textContent = `${val} ${from} = ${formatted} ${to}`;
}

// Event listeners
typeEl.addEventListener("change", () => {
    populateUnits(typeEl.value);
    update();
});

fromEl.addEventListener("change", update);
toEl.addEventListener("change", update);
valueEl.addEventListener("input", update);

// Initialize
populateUnits(typeEl.value);
update();
