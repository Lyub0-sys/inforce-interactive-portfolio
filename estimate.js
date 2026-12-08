//          1. DOM ELEMENTS
const estimateError = document.getElementById("estimate-error");
const resultMake = document.getElementById("make");
const resultModel = document.getElementById("model");
const resultMechanic = document.getElementById("result-mechanic");
const resultDiscount = document.getElementById("result-discount");
const resultInspection = document.getElementById("result-inspection");
const resultRepair = document.getElementById("result-repair");
const resultExpenses = document.getElementById("result-expenses");
const resultBox = document.getElementById("result-box");
const resultLabel = document.getElementById("result-label");
const resultBalance = document.getElementById("result-balance");
const resultStatus = document.getElementById("result-status");
const resultExplanation = document.getElementById("result-explanation");
const aiRecommendationsButton = document.getElementById("AI-recommendations");
const aiResult = document.getElementById("ai-result");
// ========================================

// ========================================
// 2. LOAD STORED DATA

const savedData = localStorage.getItem("inspectionData");
console.log(savedData);

if (savedData !== null) {
    const inspectionData = JSON.parse(savedData);
    console.log(inspectionData);
    resultMake.textContent = inspectionData.make;
    resultModel.textContent = inspectionData.model;
    resultMechanic.textContent = inspectionData.mechanicNotes;
} else {
    estimateError.textContent = "Няма запазени данни от огледа.";
}
// ========================================

// ========================================
// 3. FINANCIAL CALCULATIONS
// ========================================

// ========================================
// 4. DISPLAY RESULTS
// ========================================

// ========================================
// 5. AI ASSISTANT
// ========================================

// ========================================
// 6. EVENT LISTENERS
// ========================================

// ========================================
// 7. INITIALIZATION
// ========================================