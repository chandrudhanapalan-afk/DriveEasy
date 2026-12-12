const API_URL = "/api/cars";

const params = new URLSearchParams(window.location.search);
const carId = params.get("carId");

async function loadCarDetails() {

    if (!carId) {
        document.getElementById("carName").textContent =
            "Car ID not found";
        return;
    }

    try {

        const response = await fetch(`${API_URL}/${carId}`);

        if (!response.ok) {
            throw new Error("Car not found");
        }

        const car = await response.json();

        document.getElementById("carImage").src =
            car.imageUrl || "https://placehold.co/600x400?text=Car";

        document.getElementById("carName").textContent =
            `${car.brand} ${car.carName}`;

        document.getElementById("carType").textContent =
            car.carType || "Not available";

        document.getElementById("fuelType").textContent =
            car.fuelType || "Not available";

        document.getElementById("transmission").textContent =
            car.transmission || "Not available";

        document.getElementById("location").textContent =
            car.location || "Not available";

        document.getElementById("description").textContent =
            car.description || "No description available";

        document.getElementById("price").textContent =
            `₹${car.pricePerDay} / day`;

        const bookButton = document.getElementById("bookButton");
        const availability = document.getElementById("availability");

        if (car.availability === false) {

            availability.textContent = "Currently unavailable";
            bookButton.disabled = true;

        } else {

            availability.textContent = "Available";
            bookButton.disabled = false;

            bookButton.addEventListener("click", function () {
                window.location.href =
                    `booking.html?carId=${car.carId}`;
            });
        }

    } catch (error) {

        document.getElementById("carName").textContent =
            "Unable to load car details";

        console.error("Error:", error);
    }
}

loadCarDetails();