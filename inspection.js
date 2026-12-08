// ========================================
// 1. ДАННИ ЗА АВТОМОБИЛА
// ========================================
// --- 1.1 DOM ELEMENTS ---

const makeInput = document.getElementById("make");
const modelInput = document.getElementById("model");
const searchVehicleButton = document.getElementById("search-vehicle");
const apiStatus = document.getElementById("api-status");
const newCount = document.getElementById("new-count");
const usedCars = document.getElementById("used-cars");
const totalRegistrations = document.getElementById("total-registrations");
const newPercent = document.getElementById("new");
const usedPercent = document.getElementById("used");




//  --- 1.2 REST API ---

//  --- 1.3 Search Event Listener ---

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
    if (discountInput.value ==="") {
        formError.textContent = "Pleace enter a discount value";
        return false;
    }
    if (inspectionCostInput.value ==="") {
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

inspectionForm.addEventListener("submit", function(event) {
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
