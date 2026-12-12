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

// --- 2.2 Financial Calculations ---
function calculateFinancials(data) {
    const discount = data.discount;
    const inspectionCost = data.inspectionCost;
    const repairCost = data.repairCost;
if (repairCost === null) {
    const availableForRepair = Math.round((discount - inspectionCost) * 100) / 100;

    return {
        pending: true,
        availableForRepair: availableForRepair
    };
}
    const totalExpenses = Math.round((inspectionCost + repairCost) * 100) / 100;
    const balance = Math.round((discount - totalExpenses) * 100) / 100;
    return {
        pending: false,
        balance: balance,
        totalExpenses: totalExpenses
    };
}

// --- 2.3 Display Financial Results ---
function displayFinancialResults(data, financialResult) {
    resultDiscount.textContent = data.discount + " €";
    resultInspection.textContent = data.inspectionCost + " €";

if (financialResult.pending === true) {
    resultLabel.textContent = "Оставаща сума след огледа";
    resultRepair.textContent = "Все още няма оферта";
    resultExpenses.textContent = "Все още не са известни";
    resultBalance.textContent = financialResult.availableForRepair + " €";
    resultStatus.textContent = "Остава да уточните цената на ремонта.";
    return;
}

    resultRepair.textContent = data.repairCost + " €";
    resultExpenses.textContent = financialResult.totalExpenses + " €";
    resultBalance.textContent = financialResult.balance + " €";

    if (financialResult.balance < 0) {
        resultLabel.textContent = "Необходимо доплащане";
        resultBalance.textContent = Math.abs(financialResult.balance) + " €";
        resultStatus.textContent = "Отстъпката не покрива разходите";
        resultBox.classList.replace("result-pending", "result-negative");
    }
    else if (financialResult.balance > 0) {
        resultLabel.textContent = "Спестени средства";
        resultStatus.textContent = "Отстъпката покрива разходите";
        resultBox.classList.replace("result-pending", "result-positive");
    }
    else {
        resultLabel.textContent = "Без доплащане и спестяване";
        resultStatus.textContent = "Отстъпката покрива точно разходите.";
        resultBox.classList.replace("result-pending", "result-zero");
    }
}


// ========================================

// ========================================
// 3. КАКВО ОЗНАЧАВА РЕЗУЛТАТЪТ?// ========================================
// --- 3.1 DOM ELEMENTS ---
const resultExplanation = document.getElementById("result-explanation");

// --- 3.2 Display Explanation ---
function displayExplanation(financialResult) {
    if (financialResult.pending === true) {
    resultExplanation.textContent = "Това е предварителна сметка без цената на ремонта. Поискайте оферта от сервиза, за да разберете дали отстъпката ще покрие всички разходи.";
    return;
    }
    if(financialResult.balance < 0) {
      resultExplanation.textContent = "Необходими са още " + Math.abs(financialResult.balance) + " € за покриване на посочените разходи.";
    }
    else if(financialResult.balance > 0) {
        resultExplanation.textContent = "След покриване на огледа и ремонта от договорената отстъпка остават " + financialResult.balance + " €.";    
    }
    else {
        resultExplanation.textContent = "Договорената отстъпка покрива точно разходите за оглед и ремонт. Не остава финансов резерв.";
    }
}

// 4. AI ПОМОЩНИК
// --- 4.1 DOM ELEMENTS ---
const aiRecommendationsButton = document.getElementById("AI-recommendations");
const aiResult = document.getElementById("ai-result");

// --- 4.2 AI Logic ---

aiRecommendationsButton.addEventListener("click", async function() {
    const notes = resultMechanic.textContent.trim();

    if (notes === "" || notes.length > 400) {
        aiResult.textContent = "Няма валидни бележки от механика.";
        return;
    }

    aiResult.textContent = "Генериране...";
    aiRecommendationsButton.disabled = true;

    try {
        const response = await fetch(
            "https://inforce-ai-advisor.lyubomir-l.workers.dev/",
            {
                method: "POST",
                body: notes
            }
        );

        if (!response.ok) {
            throw new Error("AI request failed");
        }

        aiResult.textContent = await response.text();
    }
    catch (error) {
        console.error(error);
        aiResult.textContent = "AI помощникът временно не е достъпен.";
    }
    finally {
        aiRecommendationsButton.disabled = false;
    }
});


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

    // Call calculateFinancials() from Section 2.2
    const financialResult = calculateFinancials(inspectionData);
    console.log(financialResult);

    // Call displayFinancialResults() from Section 2.3
    displayFinancialResults(inspectionData, financialResult);

    // Call displayExplanation() from Section 3.2
    displayExplanation(financialResult);
}
    else {
        estimateError.textContent = "Няма запазени данни от огледа.";
}