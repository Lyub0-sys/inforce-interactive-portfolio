// DOM Elements
const loadVehicle = document.getElementById("load-vehicle");
const vehicleStatus = document.getElementById("vehicle-status");
const vehicleList = document.getElementById("vehicle-list");

// --- Vehicle REST API Requests ---
function requestVehicleApi(options, path = "/vehicles") {

    return fetch("https://inforce-vehicle-records-api.lyubomir-l.workers.dev" + path, options)
        .then(response => {
            console.log("HTTP status:", response.status);

            if (!response.ok) {
                throw new Error("HTTP " + response.status);
            }

            return response.json();
        })
        .then(data => {
            console.log("API response:", data);
            return data;
        })
        .catch(error => {
            console.error(error);
        });

}
function renderVehicles(vehicles) {
    vehicleList.textContent = "";

    for (const vehicle of vehicles) {
        const item = document.createElement("li");
        item.textContent = `${vehicle.id}. ${vehicle.make} ${vehicle.model}`;
        vehicleList.appendChild(item);
    }
}

// Event listeners
loadVehicle.addEventListener("click", async function () {
    vehicleStatus.textContent = "Проверява се";
    const data = await requestVehicleApi({ method: "GET" });

    if (!Array.isArray(data)) {
        vehicleList.textContent = "";
        vehicleStatus.textContent = "Неуспешно зареждане на автомобилите.";
        return;
    }
    renderVehicles(data);
    vehicleStatus.textContent = `Записани автомобили: ${data.length}`;
});
