
const API_URL = "/api/admin";

const carForm = document.getElementById("carForm");

async function loadDashboard() {
    try {
        const response = await fetch(`${API_URL}/dashboard`);
        if (!response.ok) throw new Error("Unable to load dashboard");

        const stats = await response.json();

        document.getElementById("totalCars").textContent = stats.totalCars;
        document.getElementById("totalBookings").textContent = stats.totalBookings;
        document.getElementById("availableCars").textContent = stats.availableCars;

    } catch (error) {
        console.error(error);
    }
}

async function loadAdminCars() {
    try {
        const response = await fetch("/api/cars");
        if (!response.ok) throw new Error("Unable to load cars");

        const cars = await response.json();

        const container = document.getElementById("adminCarContainer");
        container.innerHTML = "";

        if (cars.length === 0) {
            container.innerHTML = "<p>No cars found.</p>";
            return;
        }

        cars.forEach(car => {
            const card = document.createElement("div");
            card.classList.add("admin-card");

            card.innerHTML = `
                <h3>${car.brand} ${car.carName}</h3>
                <p>Type: ${car.carType}</p>
                <p>Fuel: ${car.fuelType}</p>
                <p>Price: ₹${car.pricePerDay} / day</p>
                <p>Location: ${car.location}</p>
                <p>Status: ${car.availability ? "Available" : "Unavailable"}</p>

                <button class="btn" onclick="editCar(${car.carId})">
                    Edit
                </button>

                <button class="btn" onclick="deleteCar(${car.carId})">
                    Delete
                </button>
            `;

            container.appendChild(card);
        });

    } catch (error) {
        console.error(error);
    }
}

async function loadAdminBookings() {
    try {
        const response = await fetch(`${API_URL}/bookings`);
        if (!response.ok) throw new Error("Unable to load bookings");

        const bookings = await response.json();

        const container = document.getElementById("adminBookingContainer");
        container.innerHTML = "";

        if (bookings.length === 0) {
            container.innerHTML = "<p>No bookings found.</p>";
            return;
        }

        bookings.forEach(booking => {
            const card = document.createElement("div");
            card.classList.add("admin-card");

            card.innerHTML = `
                <h3>Booking: ${booking.bookingCode}</h3>
                <p>Customer: ${booking.customerName}</p>
                <p>Email: ${booking.email}</p>
                <p>Phone: ${booking.phone}</p>
                <p>Car: ${booking.car.brand} ${booking.car.carName}</p>
                <p>Pickup: ${booking.pickupDate}</p>
                <p>Return: ${booking.returnDate}</p>
                <p>Status: ${booking.bookingStatus}</p>
                <h3>Total: ₹${booking.totalAmount}</h3>
            `;

            container.appendChild(card);
        });

    } catch (error) {
        console.error(error);
    }
}

function showCarForm() {
    carForm.reset();
    document.getElementById("carId").value = "";
    document.getElementById("formTitle").textContent = "Add New Car";
    document.getElementById("carFormContainer").style.display = "block";
}

function hideCarForm() {
    document.getElementById("carFormContainer").style.display = "none";
}

carForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const carId = document.getElementById("carId").value;

    const carData = {
        carName: document.getElementById("carName").value,
        brand: document.getElementById("brand").value,
        carType: document.getElementById("carType").value,
        fuelType: document.getElementById("fuelType").value,
        transmission: document.getElementById("transmission").value,
        pricePerDay: document.getElementById("pricePerDay").value,
        location: document.getElementById("location").value,
        imageUrl: document.getElementById("imageUrl").value,
        description: document.getElementById("description").value,
        availability: document.getElementById("availability").value === "true"
    };

    try {
        const response = await fetch(
            carId ? `${API_URL}/cars/${carId}` : `${API_URL}/cars`,
            {
                method: carId ? "PUT" : "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(carData)
            }
        );

        if (!response.ok) throw new Error("Unable to save car");

        alert(carId ? "Car updated successfully!" : "Car added successfully!");

        hideCarForm();
        await loadAdminCars();
        await loadDashboard();

    } catch (error) {
        alert(error.message);
    }
});

async function editCar(carId) {
    try {
        const response = await fetch(`/api/cars/${carId}`);
        if (!response.ok) throw new Error("Unable to get car details");

        const car = await response.json();

        document.getElementById("carId").value = car.carId;
        document.getElementById("carName").value = car.carName;
        document.getElementById("brand").value = car.brand;
        document.getElementById("carType").value = car.carType;
        document.getElementById("fuelType").value = car.fuelType;
        document.getElementById("transmission").value = car.transmission;
        document.getElementById("pricePerDay").value = car.pricePerDay;
        document.getElementById("location").value = car.location;
        document.getElementById("imageUrl").value = car.imageUrl || "";
        document.getElementById("description").value = car.description || "";
        document.getElementById("availability").value = String(car.availability);

        document.getElementById("formTitle").textContent = "Update Car";
        document.getElementById("carFormContainer").style.display = "block";

    } catch (error) {
        alert(error.message);
    }
}

async function deleteCar(carId) {
    if (!confirm("Are you sure you want to delete this car?")) return;

    try {
        const response = await fetch(`${API_URL}/cars/${carId}`, {
            method: "DELETE"
        });

        if (!response.ok) throw new Error("Unable to delete car");

        alert("Car deleted successfully!");

        await loadAdminCars();
        await loadDashboard();

    } catch (error) {
        alert(error.message);
    }
}

// Load all dashboard data
loadDashboard();
loadAdminCars();
loadAdminBookings();
function adminLogout() {
    sessionStorage.removeItem("adminLoggedIn");
    window.location.href = "admin-login.html";
}