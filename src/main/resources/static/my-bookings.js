
const API_URL = "/api/bookings";

const bookingContainer = document.getElementById("bookingContainer");

document.getElementById("findBookings").addEventListener("click", loadBookings);

async function loadBookings() {

    const email = document.getElementById("bookingEmail").value.trim();

    if (!email) {
        alert("Please enter your email address.");
        return;
    }

    try {

        const response = await fetch(
            `${API_URL}/email/${encodeURIComponent(email)}`
        );

        if (!response.ok) {
            throw new Error("Unable to fetch bookings");
        }

        const bookings = await response.json();

        displayBookings(bookings);

    } catch (error) {

        bookingContainer.innerHTML =
            "<p>Unable to load bookings. Please try again.</p>";

        console.error(error);
    }
}

function displayBookings(bookings) {

    bookingContainer.innerHTML = "";

    if (bookings.length === 0) {

        bookingContainer.innerHTML =
            "<p>No bookings found for this email.</p>";

        return;
    }

    bookings.forEach(booking => {

        const card = document.createElement("div");

        card.classList.add("admin-card");

        card.innerHTML = `
            <h3>Booking: ${booking.bookingCode}</h3>
            <p>Customer: ${booking.customerName}</p>
            <p>Car: ${booking.car.brand} ${booking.car.carName}</p>
            <p>Pickup: ${booking.pickupDate}</p>
            <p>Return: ${booking.returnDate}</p>
            <p>Days: ${booking.numberOfDays}</p>
            <p>Status: ${booking.bookingStatus}</p>
            <h3>Total: ₹${booking.totalAmount}</h3>

            ${
            booking.bookingStatus !== "CANCELLED"
                ? `<button class="btn cancel-btn"
                    onclick="cancelBooking(${booking.bookingId})">
                    Cancel Booking
                   </button>`
                : "<p>Booking Cancelled</p>"
        }
        `;

        bookingContainer.appendChild(card);
    });
}

// Cancel booking
async function cancelBooking(bookingId) {

    const confirmCancel = confirm(
        "Are you sure you want to cancel this booking?"
    );

    if (!confirmCancel) {
        return;
    }

    try {

        const response = await fetch(
            `${API_URL}/${bookingId}/cancel`,
            {
                method: "PUT"
            }
        );

        if (!response.ok) {
            throw new Error("Unable to cancel booking");
        }

        alert("Booking cancelled successfully!");

        await loadBookings();

    } catch (error) {

        alert("Cancellation failed: " + error.message);

        console.error(error);
    }
}