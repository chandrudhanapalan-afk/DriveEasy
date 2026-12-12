
const API_URL = "/api/cars";

const carContainer = document.getElementById("carContainer");

// Load all cars
async function loadCars() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load cars");
        }

        const cars = await response.json();
        displayCars(cars);

    } catch (error) {
        console.error("Error:", error);
        carContainer.innerHTML =
            "<p>Unable to load cars. Please try again later.</p>";
    }
}

// Display cars
function displayCars(cars) {

    carContainer.innerHTML = "";

    if (cars.length === 0) {
        carContainer.innerHTML =
            "<p>No available cars found for your selection.</p>";
        return;
    }

    cars.forEach(car => {

        const carCard = document.createElement("div");
        carCard.classList.add("car-card");

        carCard.innerHTML = `
            <img src="${car.imageUrl || 'https://placehold.co/400x250?text=Car'}"
                 alt="${car.carName}">

            <div class="car-info">
                <h3>${car.brand} ${car.carName}</h3>
                <p>${car.carType} | ${car.fuelType}</p>
                <p>${car.transmission}</p>
                <p>${car.location}</p>
                <h4>₹${car.pricePerDay} / day</h4>

                <button class="btn"
                        onclick="bookCar(${car.carId})">
                    View Details
                </button>
            </div>
        `;

        carContainer.appendChild(carCard);
    });
}

// Search cars
async function searchCars() {

    const location =
        document.getElementById("location").value.trim();

    const carType =
        document.getElementById("carType").value;

    const fuelType =
        document.getElementById("fuelType").value;

    const minPrice =
        document.getElementById("minPrice").value;

    const maxPrice =
        document.getElementById("maxPrice").value;

    const pickupDate =
        document.getElementById("pickupDate").value;

    const returnDate =
        document.getElementById("returnDate").value;

    if ((pickupDate && !returnDate) ||
        (!pickupDate && returnDate)) {

        alert("Please select both pickup and return dates");
        return;
    }

    if (pickupDate && returnDate) {

        if (returnDate <= pickupDate) {
            alert("Return date must be after pickup date");
            return;
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const selectedDate = new Date(pickupDate + "T00:00:00");

        if (selectedDate < today) {
            alert("Pickup date cannot be in the past");
            return;
        }
    }

    if (minPrice && maxPrice &&
        Number(maxPrice) < Number(minPrice)) {

        alert("Maximum price must be greater than minimum price");
        return;
    }

    const params = new URLSearchParams();

    if (location) params.append("location", location);
    if (carType) params.append("carType", carType);
    if (fuelType) params.append("fuelType", fuelType);
    if (minPrice) params.append("minPrice", minPrice);
    if (maxPrice) params.append("maxPrice", maxPrice);
    if (pickupDate) params.append("pickupDate", pickupDate);
    if (returnDate) params.append("returnDate", returnDate);

    try {

        const response = await fetch(
            `${API_URL}/filter?${params.toString()}`
        );

        if (!response.ok) {
            throw new Error("Search failed");
        }

        const cars = await response.json();
        displayCars(cars);

    } catch (error) {

        console.error("Search error:", error);

        carContainer.innerHTML =
            "<p>Unable to search cars. Please try again.</p>";
    }
}

// Reset filters
function resetFilters() {

    document.getElementById("location").value = "";
    document.getElementById("carType").value = "";
    document.getElementById("fuelType").value = "";
    document.getElementById("minPrice").value = "";
    document.getElementById("maxPrice").value = "";
    document.getElementById("pickupDate").value = "";
    document.getElementById("returnDate").value = "";

    loadCars();
}

// Open car details
function bookCar(carId) {
    window.location.href =
        `car-details.html?carId=${carId}`;
}

// Button events
document.getElementById("searchBtn")
    .addEventListener("click", searchCars);

document.getElementById("resetFilters")
    .addEventListener("click", resetFilters);

// Initial loading
loadCars();
