const listDiv = document.getElementById("location-list");

window.addEventListener("DOMContentLoaded", loadLocations);

async function loadLocations() {
  try {
    const locations = await apiGet("/locations");
    if (locations.length === 0) {
      listDiv.innerHTML = "<p>No locations yet.</p>";
      return;
    }
    let html = "";
    for (const loc of locations) {
      html += `
        <div class="location-card">
          <h3>${loc.name}</h3>
          <p>📍 ${loc.address}, ${loc.city}</p>
          <p>📞 ${loc.phone}</p>
          <p>🕒 ${loc.hours || "Open daily"}</p>
        </div>
      `;
    }
    listDiv.innerHTML = html;
  } catch (error) {
    listDiv.innerHTML = `<p class="message error">Could not load locations.</p>`;
    console.error(error);
  }
}
