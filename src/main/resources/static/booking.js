
const API_URL = "/api";

let selectedCar = null;

// Load selected car details
async function loadSelectedCar() {

    const params = new URLSearchParams(window.location.search);
    const carId = params.get("carId");

    const container = document.getElementById("selectedCarDetails");

    if (!carId) {
        container.textContent = "No car selected.";
        return;
    }

    try {
        const response = await fetch(`${API_URL}/cars/${carId}`);

        if (!response.ok) {
            throw new Error("Unable to load car details");
        }

        selectedCar = await response.json();

        container.innerHTML = `
            <h3>${selectedCar.brand} ${selectedCar.carName}</h3>
            <p>Car Type: ${selectedCar.carType}</p>
            <p>Fuel: ${selectedCar.fuelType}</p>
            <p>Transmission: ${selectedCar.transmission}</p>
            <p>Location: ${selectedCar.location}</p>
            <h3>₹${selectedCar.pricePerDay} / day</h3>
        `;

    } catch (error) {
        container.textContent = "Unable to load car details.";
        console.error(error);
    }
}

// Submit booking form
document.getElementById("bookingForm").addEventListener("submit", async function(event) {

    event.preventDefault();

    if (!selectedCar) {
        alert("Please select a car first.");
        return;
    }

    const pickupDate = document.getElementById("pickupDate").value;
    const returnDate = document.getElementById("returnDate").value;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (!pickupDate || !returnDate) {
        alert("Please select both dates.");
        return;
    }

    if (new Date(pickupDate + "T00:00:00") < today) {
        alert("Pickup date cannot be in the past.");
        return;
    }

    if (returnDate <= pickupDate) {
        alert("Return date must be after pickup date.");
        return;
    }

    const bookingData = {
        customerName: document.getElementById("customerName").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        car: {
            carId: selectedCar.carId
        },
        pickupDate: pickupDate,
        returnDate: returnDate,
        paymentMethod: document.getElementById("paymentMethod").value
    };

    try {

        const response = await fetch(`${API_URL}/bookings`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(bookingData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Booking failed");
        }

        alert(
            "Booking Successful!\n" +
            "Booking Code: " + result.bookingCode +
            "\nTotal Amount: ₹" + result.totalAmount
        );

        document.getElementById("bookingForm").reset();

    } catch (error) {

        alert("Booking failed: " + error.message);
        console.error(error);
    }

});

// Load car when page opens
loadSelectedCar();
