function updateClock() {
    let now = new Date(); // Get the current date and time
    let hours = now.getHours(); // Get the current hour
    let minutes = now.getMinutes(); // Get the current minutes
    let seconds = now.getSeconds(); // Get the current seconds

    // Format time to always have two digits (e.g., 09:05:07)
    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    // Update the clock display
    let timeString = `${hours}:${minutes}:${seconds}`;
    document.getElementById("clock").innerText = timeString;
}

// Update the clock every second
setInterval(updateClock, 1000);

// Call the function once to display the clock immediately
updateClock();
