// Runs when the page loads
window.addEventListener("DOMContentLoaded", loadMenu);

async function loadMenu() {
  const listDiv = document.getElementById("menu-list");

  try {
    // Call GET http://localhost:8080/api/menu
    const items = await apiGet("/menu");

    // If list is empty
    if (items.length === 0) {
      listDiv.innerHTML = "<p>No menu items yet.</p>";
      return;
    }

    // Build HTML for each item
    let html = "";
    for (const item of items) {
      html += `
        <div class="menu-card">
          <span class="category">${item.category || "Item"}</span>
          <h3>${item.name}</h3>
          <p>${item.description || ""}</p>
          <p class="price">$${item.price}</p>
        </div>
      `;
    }
    listDiv.innerHTML = html;

  } catch (error) {
    listDiv.innerHTML = `<p class="message error">Could not load menu. Is the API running on port 8080?</p>`;
    console.error(error);
  }
}
