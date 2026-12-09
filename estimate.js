// ========================================
// 1. ВАШИЯТ АВТОМОБИЛ
// ========================================

// --- 1.1 DOM ELEMENTS ---
const resultMake = document.getElementById("make");
const resultModel = document.getElementById("model");
const resultMechanic = document.getElementById("result-mechanic");


// --- 1.2 Display Vehicle ---
function displayVehicle(data) {
    resultMake.textContent = data.make;
    resultModel.textContent = data.model;
    resultMechanic.textContent = data.mechanicNotes;
}  
// ========================================
// 2. ФИНАНСОВАТА РАВНОСМЕТКА

// --- 2.1 DOM ELEMENTS ---
const resultDiscount = document.getElementById("result-discount");
const resultInspection = document.getElementById("result-inspection");
const resultRepair = document.getElementById("result-repair");
const resultExpenses = document.getElementById("result-expenses");
const resultBox = document.getElementById("result-box");
const resultLabel = document.getElementById("result-label");
const resultBalance = document.getElementById("result-balance");
const resultStatus = document.getElementById("result-status");

// ========================================

// ========================================
// 3. КАКВО ОЗНАЧАВА РЕЗУЛТАТЪТ?// ========================================
// --- 3.1 DOM ELEMENTS ---
const resultExplanation = document.getElementById("result-explanation");

// --- 3.2 Display Explanation ---
// Предстои

// 4. AI ПОМОЩНИК
// --- 4.1 DOM ELEMENTS ---
const aiRecommendationsButton = document.getElementById("AI-recommendations");
const aiResult = document.getElementById("ai-result");

// --- 4.2 AI Logic ---
// Предстои

// ========================================
// 5. ОБЩА ЛОГИКА

// --- 5.1 Shared DOM Elements - estimateError ---
const estimateError = document.getElementById("estimate-error");

// --- 5.2 Load Stored Data ---
const savedData = localStorage.getItem("inspectionData");
console.log(savedData);

if (savedData !== null) {
    const inspectionData = JSON.parse(savedData);
    console.log(inspectionData);

    // Call displayVehicle() from Section 1.2
    displayVehicle(inspectionData);
} else {
    estimateError.textContent = "Няма запазени данни от огледа.";
}