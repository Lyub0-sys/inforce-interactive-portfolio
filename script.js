// DOM елементи
const goalInput = document.getElementById("goal");
const goalForm = document.getElementById("goal-form");
const goalList = document.getElementById("goal-list");
const totalCount = document.getElementById("total-count");
const completedCount = document.getElementById("completed-count");
const progressPercent = document.getElementById("progress-percent");
const emptyMessage = document.getElementById("empty-message");
const filterAll = document.getElementById("filter-all");
const filterActive = document.getElementById("filter-active");
const filterCompleted = document.getElementById("filter-completed");
const themeToggle = document.getElementById("theme-toggle");

    // Светъл и тъмен режим
const savedTheme = localStorage.getItem("darkMode");
if (savedTheme === "true") {
    document.body.classList.add("dark-mode");
    if (themeToggle) {
        themeToggle.textContent = "Светъл режим";
    }
}
themeToggle.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");
    if (document.body.classList.contains("dark-mode")) {
        themeToggle.textContent = "Светъл режим";
    } else {
        themeToggle.textContent = "Тъмен режим";
    }
    localStorage.setItem("darkMode", document.body.classList.contains("dark-mode"));
});

// Филтриране на целите
let currentFilter = "all";
function updateEmptyMessage() {
    const total = goalList.children.length;
    const completed = goalList.querySelectorAll("input:checked").length;

    if (total === 0) {
        emptyMessage.textContent = "Все още няма цели. Добави първата си цел.";
    } else if (currentFilter === "active" && completed === total) {
        emptyMessage.textContent = "Няма активни цели.";
    } else if (currentFilter === "completed" && completed === 0) {
        emptyMessage.textContent = "Няма завършени цели.";
    } else {
        emptyMessage.textContent = "";
    }
}
filterAll.addEventListener("click", function() {
    currentFilter = "all";
    for (const goalItem of goalList.children) {
        goalItem.style.display = "";
    }
    updateEmptyMessage();
});
filterActive.addEventListener("click", function() {
currentFilter = "active";
    for (const goalItem of goalList.children) {
        const checkbox = goalItem.querySelector("input");
        if (checkbox.checked === true) {
            goalItem.style.display = "none";
        } else {
            goalItem.style.display =""; }
    }
    updateEmptyMessage();
});
filterCompleted.addEventListener("click", function() {
    currentFilter = "completed";
    for (const goalItem of goalList.children) {
        const checkbox = goalItem.querySelector("input");
        if (checkbox.checked === false) {
            goalItem.style.display = "none";
        } else {
            goalItem.style.display =""; }
     }    
     updateEmptyMessage()
});

// Запазване на учебните цели
function saveGoals() {

    const goals = [];

    for (const goalItem of goalList.children) {
        const goalText = goalItem.querySelector("span");
        const text = goalText.textContent;
        const checkbox = goalItem.querySelector("input");
        const completed = checkbox.checked;
        goals.push({text: text, completed: completed});
    }
    localStorage.setItem("goals", JSON.stringify(goals));
}


// Създаване на учебна цел
function addGoal(goalValue, completed) {
    const newGoal = document.createElement("li");
    const goalText = document.createElement("span");
    goalText.textContent = goalValue;
    newGoal.appendChild(goalText);
    if (completed === true) {
        goalText.style.textDecoration = "line-through";
    }   

    const goalCheckbox = document.createElement("input");
    goalCheckbox.type = "checkbox";
    goalCheckbox.checked = completed;

     newGoal.appendChild(goalCheckbox);
    goalCheckbox.addEventListener("change", function() {
        if (goalCheckbox.checked === true) {
            goalText.style.textDecoration = "line-through";
        }
        else {
            goalText.style.textDecoration = "none";
        }
        if (goalCheckbox.checked === true && currentFilter === "active") {
            newGoal.style.display = "none"; 
        }
        if (goalCheckbox.checked === false && currentFilter === "completed") {
            newGoal.style.display = "none";
         }

        saveGoals();
        const checkGoals = goalList.querySelectorAll("input:checked");
        completedCount.textContent = checkGoals.length;
        const percent = Math.round((checkGoals.length/totalCount.textContent) * 100);
        progressPercent.textContent = percent;
        updateEmptyMessage();
    });

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Изтрий";
    newGoal.appendChild(deleteButton);

    deleteButton.addEventListener("click", function() {
        if (!confirm("Сигурен ли си?")) {
            return;
        }
        newGoal.remove();
        saveGoals();
        totalCount.textContent = goalList.children.length;
        const checkGoals = goalList.querySelectorAll("input:checked");
        completedCount.textContent = checkGoals.length;
        if (goalList.children.length === 0) {
            progressPercent.textContent = 0;
        } else {
            const percent = Math.round((checkGoals.length / goalList.children.length) * 100);
            progressPercent.textContent = percent;
        }
        updateEmptyMessage();
    });

    goalList.appendChild(newGoal);
    if (currentFilter === "completed" && completed === false) {
        newGoal.style.display = "none";
    }
    if (currentFilter === "active" && completed === true) {
        newGoal.style.display = "none";
    }
    totalCount.textContent = goalList.children.length;
    const checkGoals = goalList.querySelectorAll("input:checked");
    completedCount.textContent = checkGoals.length;
    if (goalList.children.length === 0) {
        progressPercent.textContent = 0;
    } else {
        const percent = Math.round((checkGoals.length / goalList.children.length) * 100);
        progressPercent.textContent = percent;
    }
    updateEmptyMessage();
}

// Добавяне и проверка на нова учебна цел
goalForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const goalValue = goalInput.value.trim();
    const normalizedGoal = goalValue.toLowerCase();
    if (goalValue === "") {
        alert("Моля, въведи учебна цел.");
        return;
    }
    for (const goalItem of goalList.children) {
        const goalText = goalItem.querySelector("span");
        const existingText = goalText.textContent;
        const normalizedExistingText = existingText.trim().toLowerCase();
        if(normalizedGoal === normalizedExistingText) {  
            alert("Тази цел вече съществува");
            return
        } 
    }
    addGoal(goalValue, false);
    saveGoals();
    goalInput.value = "";
});

// Първоначално зареждане и възстановяване на учебните цели
const savedGoalsText = localStorage.getItem("goals");

if (savedGoalsText === null) {
    addGoal("Усвояване на обектно ориентираното програмиране по Python", false);
    addGoal("Усвояване на SQL и NoSQL", false);
    addGoal("Git и Jira", false);

    saveGoals();
} else {
    const savedGoals = JSON.parse(savedGoalsText);

    for (const savedGoal of savedGoals) {
        addGoal(savedGoal.text, savedGoal.completed);
    }
}
const checkGoals = goalList.querySelectorAll("input:checked");
completedCount.textContent = checkGoals.length;
if (goalList.children.length === 0) {
    progressPercent.textContent = 0;
} else {
    const percent = Math.round((checkGoals.length / goalList.children.length) * 100);
    progressPercent.textContent = percent;
}
updateEmptyMessage();