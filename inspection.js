// ========================================
// 1. ДАННИ ЗА АВТОМОБИЛА
// ========================================
// --- 1.1 DOM ELEMENTS ---

const makeInput = document.getElementById("make");
const modelInput = document.getElementById("model");
const makeOptionsDatalist = document.getElementById("make-options");
const modelOptionsDatalist = document.getElementById("model-options");
const searchVehicleButton = document.getElementById("search-vehicle");
const apiStatus = document.getElementById("api-status");
const newCount = document.getElementById("new-count");
const usedCars = document.getElementById("used-cars");
const totalRegistrations = document.getElementById("total-registrations");
const newPercent = document.getElementById("new");
const usedPercent = document.getElementById("used");




//  --- 1.2 REST API ---
let registrationRows = null;

async function loadRegistrations() {
    if (registrationRows !== null) {
        return registrationRows;
    }

    const response = await fetch(
        "https://inforce-vehicle-api.lyubomir-l.workers.dev/registrations"
    );

    if (!response.ok) {
        throw new Error("API request failed");
    }

    const result = await response.json();

    if (result.success !== true ||
        !Array.isArray(result.data) ||
        !Array.isArray(result.data[0]) ||
        result.data[0][119] !== "M1-нови" ||
        result.data[0][120] !== "M1-употр.") {
        throw new Error("Invalid API data");
    }

    registrationRows = result.data;
    return registrationRows;
}


// Find and display registrations
function showRegistrations(rows, make, model) {
    let newCars = 0;
    let usedCarsCount = 0;
    let found = false;

    for (const row of rows) {
        if (String(row[0]).trim().toUpperCase() === make &&
            String(row[1]).trim().toUpperCase() === model &&
            make !== "ОБЩО") {

            const newText = String(row[119]).trim();
            const usedText = String(row[120]).trim();
            const newNumber = Number(newText);
            const usedNumber = Number(usedText);

            if (newText === "" || usedText === "" ||
                !Number.isInteger(newNumber) || newNumber < 0 ||
                !Number.isInteger(usedNumber) || usedNumber < 0) {
                throw new Error("Invalid registration numbers");
            }

            newCars += newNumber;
            usedCarsCount += usedNumber;
            found = true;
        }
    }

    if (!found) {
        return false;
    }

    const total = newCars + usedCarsCount;

    newCount.textContent = newCars;
    usedCars.textContent = usedCarsCount;
    totalRegistrations.textContent = total;

    if (total > 0) {
        const newShare = Math.round(newCars / total * 100);
        newPercent.textContent = "Нови: " + newShare + "%";
        usedPercent.textContent = "Употребявани: " + (100 - newShare) + "%";
    }
    else {
        newPercent.textContent = "Нови: -%";
        usedPercent.textContent = "Употребявани: -%";
    }

    return true;
}


//  --- 1.3 Search Event Listener ---
makeInput.addEventListener("input", function () {
    modelInput.value = "";
    clearRegistrationResults();
    updateModelOptions();
});

modelInput.addEventListener("input", function () {
    clearRegistrationResults();
});
function addDataListOption(datalistElement, optionValue) {
    const option = document.createElement("option");
    option.value = optionValue
    datalistElement.appendChild(option);
};
function collectMakes(rows) {
    const makes = [];

    for (const row of rows) {
        const make = row[0].trim().toUpperCase();

        if (!makes.includes(make) && make !== "" && make !== "ОБЩО"
            && (Number(row[119]) > 0 || Number(row[120]) > 0)) {
            makes.push(make);
        }
    }
    return makes;
}
function populateMakeOptions(rows) {
    const makes = collectMakes(rows);
    makeOptionsDatalist.textContent = "";
    for (const make of makes) {
        addDataListOption(makeOptionsDatalist, make)
    }
}
function collectModels(rows, make) {
    const models = [];

    for (const row of rows) {
        const rowMake = row[0].trim().toUpperCase();

        if (rowMake === make && make !== "" && make !== "ОБЩО"
            && (Number(row[120]) > 0 || row[119] > 0)) {
            models.push(row[1]);
        }
    }
    return models;
}
function populateModelOptions(rows, make) {
    const models = collectModels(rows, make);
    modelOptionsDatalist.textContent = "";
    for (const model of models) {
        addDataListOption(modelOptionsDatalist, model);
    }
}
function updateModelOptions() {
    const make = makeInput.value.trim().toUpperCase();

    if (registrationRows !== null) {
        populateModelOptions(registrationRows, make);
    }
}
function clearRegistrationResults() {
    newCount.textContent = "-";
    usedCars.textContent = "-";
    totalRegistrations.textContent = "-";
    newPercent.textContent = "Нови: -%";
    usedPercent.textContent = "Употребявани: -%";
    if (registrationRows !== null) {
        apiStatus.textContent = "Изберете марка и модел и проверете регистрациите.";
    }
}
searchVehicleButton.addEventListener("click", async function () {
    const make = makeInput.value.trim().toUpperCase();
    const model = modelInput.value.trim().toUpperCase();
    clearRegistrationResults();


    if (make === "" || model === "") {
        apiStatus.textContent = "Въведете марка и модел.";
        return;
    }

    apiStatus.textContent = "Зареждане...";
    searchVehicleButton.disabled = true;

    try {
        const rows = await loadRegistrations();
        const found = showRegistrations(rows, make, model);

        if (found) {
            apiStatus.textContent = "Данните са заредени.";
        }
        else {
            apiStatus.textContent = "Няма намерен модел.";
        }
    }
    catch (error) {
        console.error(error);
        apiStatus.textContent = "Грешка при зареждане на данните.";
    }
    finally {
        searchVehicleButton.disabled = false;
    }
});

// ========================================
// 2. РЕЗУЛТАТИ ОТ ОГЛЕДА

// --- 2.1 DOM ELEMENTS - the mechanic ---

const theMechanic = document.getElementById("the-mechanic");


// ========================================
// 3. ФИНАНСОВИ ДАННИ

// --- 3.1 DOM ELEMENTS ---

const discountInput = document.getElementById("discount-form");
const inspectionCostInput = document.getElementById("inspection-cost");
const overhaulCostInput = document.getElementById("overhaul-cost");

// --- 3.2 Form Validation - validateForm() ---

function validateForm() {
    if (discountInput.value === "") {
        formError.textContent = "Pleace enter a discount value";
        return false;
    }
    if (inspectionCostInput.value === "") {
        formError.textContent = "Please enter an inspection cost";
        return false;
    }
    formError.textContent = "";
    return true;
}

// ========================================
// 4. ОБЩА ЛОГИКА

// --- 4.1 Shared DOM Elements - InspectionForm, formError, totalCostButton ---
const inspectionForm = document.getElementById("inspection-form");
const formError = document.getElementById("form-error");
const totalCostButton = document.getElementById("total-cost");



// --- 4.2 Data Collection and Storage - collectFormData() ---

function collectFormData() {
    const make = makeInput.value;
    const model = modelInput.value;
    const mechanicNotes = theMechanic.value;
    const discount = Number(discountInput.value);
    const inspectionCost = Number(inspectionCostInput.value);
    const repairCostText = overhaulCostInput.value;
    let repairCost = null;

    if (repairCostText !== "") {
        repairCost = Number(repairCostText);
    }

    const formData = {
        make: make,
        model: model,
        mechanicNotes: mechanicNotes,
        discount: discount,
        inspectionCost: inspectionCost,
        repairCost: repairCost
    };

    return formData;
}


// --- 4.3 Submission Event Listener ---

inspectionForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Call validateForm() from Section 3.2 and check its result
    if (validateForm()) {
        console.log("Form submitted");

        // Call collectFormData() from Section 4.2 and store the returned object
        const formData = collectFormData();
        console.log(formData);
        localStorage.setItem("inspectionData", JSON.stringify(formData));
        window.location.href = "estimate.html";
    }
});

// --- 4.4 Initialization ---
const savedInspectionData = localStorage.getItem("inspectionData");

if (savedInspectionData !== null) {
    const data = JSON.parse(savedInspectionData);

    makeInput.value = data.make;
    modelInput.value = data.model;
    theMechanic.value = data.mechanicNotes;
    discountInput.value = data.discount;
    inspectionCostInput.value = data.inspectionCost;
    overhaulCostInput.value = data.repairCost ?? "";
}
async function initializeMakeOptions() {
    searchVehicleButton.disabled = true;
    try {
        populateMakeOptions(await loadRegistrations());
        updateModelOptions();
        apiStatus.textContent = "Списъкът с марки е зареден.";
    }
    catch (error) {
        console.error(error);
        apiStatus.textContent = "Грешка при зареждане на марките.";
    }
    finally {
        searchVehicleButton.disabled = false;
    }
}

initializeMakeOptions();