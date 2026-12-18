
// Get HTML Elements
const clock = document.getElementById("clock");
const ampm = document.getElementById("ampm");
const date = document.getElementById("date");

// Update Clock Function
function updateClock() {

    // Get Current Date and Time
    const now = new Date();

    // Get Hours, Minutes and Seconds
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    // AM / PM
    const period = hours >= 12 ? "PM" : "AM";

    // Convert 24 Hour to 12 Hour Format
    hours = hours % 12 || 12;

    // Add Zero Before Single Digit
    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");

    // Display Time
    clock.textContent =
        `${hours}:${minutes}:${seconds}`;

    // Display AM / PM
    ampm.textContent = period;

    // Display Current Date
    date.textContent = now.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "2-digit",
        year: "numeric"
    });

}

// Run Immediately
updateClock();

// Update Every Second
setInterval(updateClock, 1000);
