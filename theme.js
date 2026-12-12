// 1. СВЕТЪЛ И ТЪМЕН РЕЖИМ

// --- 1.1 DOM ELEMENTS ---
const themeToggle = document.getElementById("theme-toggle");
// --- 1.2 LocalStorage ---
const savedTheme = localStorage.getItem("darkMode");
// --- 1.3 Load Saved Theme ---
if (savedTheme === "true") {
    document.body.classList.add("dark-mode");
    if (themeToggle) {
        themeToggle.textContent = "Светъл режим";
    }
}
// --- 1.4 Theme Toggle Event Listener ---
themeToggle.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");
    if (document.body.classList.contains("dark-mode")) {
        themeToggle.textContent = "Светъл режим";
    } else {
        themeToggle.textContent = "Тъмен режим";
    }
    localStorage.setItem("darkMode", document.body.classList.contains("dark-mode"));
});