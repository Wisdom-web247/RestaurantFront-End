const form = document.getElementById("reservation-form");
const messageDiv = document.getElementById("message");

form.addEventListener("submit", async function (event) {
  event.preventDefault(); // stop page reload

const reservationTimeValue = document.getElementById("reservationTime").value;

  const selectedTime = new Date(reservationTimeValue);
  const now = new Date();

  // BLOCK past bookings
  if (selectedTime <= now) {
    messageDiv.innerHTML = `
      <div class="message error">
        ❌ Please select a future date and time.
      </div>
    `;
    return;
  }

  // Build the data object from form fields
const data = {
  customerName: document.getElementById("customerName").value.trim(),
  email: document.getElementById("email").value.trim(),
  phone: document.getElementById("phone").value.trim(),
  reservationTime: new Date(document.getElementById("reservationTime").value).toISOString().slice(0,19),
  partySize: Number(document.getElementById("partySize").value)
};

  try {
    await apiPost("/reservations", data);
    messageDiv.innerHTML = `<div class="message success">✅ Reservation booked! See you soon.</div>`;
    form.reset();
  } catch (error) {
    messageDiv.innerHTML = `<div class="message error">❌ Could not book. Try again.</div>`;
    console.error(error);
  }
});
