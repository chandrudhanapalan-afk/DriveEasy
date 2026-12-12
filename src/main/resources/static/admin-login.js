
const API_URL = "/api/admin/login";

document.getElementById("adminLoginForm")
    .addEventListener("submit", async function(event) {

        event.preventDefault();

        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value;

        const message = document.getElementById("loginMessage");

        try {

            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username: username,
                    password: password
                })
            });

            const result = await response.json();

            if (response.ok) {

                sessionStorage.setItem("adminLoggedIn", "true");

                message.textContent = "Login successful!";
                message.style.color = "green";

                window.location.href = "admin.html";

            } else {

                message.textContent = result.message;
                message.style.color = "red";
            }

        } catch (error) {

            message.textContent = "Unable to connect to server.";
            message.style.color = "red";

            console.error(error);
        }
    });
