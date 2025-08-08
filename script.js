document.getElementById("booking-form")?.addEventListener("submit", function(event) {
    event.preventDefault();
    const name = document.getElementById("name").value;
    const vehicle = document.getElementById("vehicle").value;
    const date = document.getElementById("date").value;
    const days = document.getElementById("days").value;
    const confirmation = document.getElementById("confirmation");
    confirmation.textContent = `Thank you ${name}, your booking for ${vehicle} on ${date} for ${days} days has been received.`;
});
