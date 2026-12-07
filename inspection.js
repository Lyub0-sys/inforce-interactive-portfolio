//              1. DOM ELEMENTS
const inspectionForm = document.getElementById("inspection-form");
const makeInput = document.getElementById("make");
const modelInput = document.getElementById("model");
const searchVehicleButton = document.getElementById("search-vehicle");
const apiStatus = document.getElementById("api-status");
const newCount = document.getElementById("new-count");
const usedCars = document.getElementById("used-cars");
const totalRegistrations = document.getElementById("total-registrations");
const newPercent = document.getElementById("new");
const usedPercent = document.getElementById("used");
const theMechanic = document.getElementById("the-mechanic");
const discountInput = document.getElementById("discount-form");
const inspectionCostInput = document.getElementById("inspection-cost");
const overhaulCostInput = document.getElementById("overhaul-cost");
const formError = document.getElementById("form-error");
const totalCostButton = document.getElementById("total-cost");
// ========================================

// ========================================
// 2. FORM VALIDATION
// ========================================
function validateForm() {
    if (discountInput.value === "") {
        formError.textContent = "Please enter a discount value.";
        return false;
    }
    if (inspectionCostInput.value === "") {
        formError.textContent = "Please enter an inspection cost.";
        return false;
    }
    formError.textContent = "";
    return true;
}

// ========================================
// 3. DATA COLLECTION AND STORAGE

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
// ========================================

// ========================================
// 4. VEHICLE REGISTRATION API
// ========================================

// ========================================
            // 5. EVENT LISTENERS

inspectionForm.addEventListener("submit", function(event) {
    event.preventDefault();
    if (validateForm()) {
        console.log("Form submitted");
    }
});


// ========================================

// ========================================
// 6. INITIALIZATION
// ========================================