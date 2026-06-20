const reviewForm = document.getElementById("review-form");
const reviewList = document.getElementById("review-list");
const msg = document.getElementById("message");

// Load reviews when page opens
window.addEventListener("DOMContentLoaded", loadReviews);

async function loadReviews() {
  try {
    const reviews = await apiGet("/reviews");
    if (reviews.length === 0) {
      reviewList.innerHTML = "<p>No reviews yet. Be the first!</p>";
      return;
    }
    let html = "";
    for (const r of reviews) {
      const stars = "⭐".repeat(r.rating);
      html += `
        <div class="review-card">
          <div class="name">${r.customerName}</div>
          <div class="stars">${stars}</div>
          <p>${r.comment}</p>
          <div class="date">${r.createdAt ? new Date(r.createdAt).toLocaleDateString() : ""}</div>
        </div>
      `;
    }
    reviewList.innerHTML = html;
  } catch (error) {
    reviewList.innerHTML = `<p class="message error">Could not load reviews.</p>`;
    console.error(error);
  }
}

// Handle new review submit
reviewForm.addEventListener("submit", async function (e) {
  e.preventDefault();
  const data = {
    customerName: document.getElementById("customerName").value,
    rating: parseInt(document.getElementById("rating").value),
    comment: document.getElementById("comment").value
  };
  try {
    await apiPost("/reviews", data);
    msg.innerHTML = `<div class="message success">✅ Thanks for your review!</div>`;
    reviewForm.reset();
    loadReviews(); // refresh list
  } catch (error) {
    msg.innerHTML = `<div class="message error">❌ Could not submit review.</div>`;
    console.error(error);
  }
});
