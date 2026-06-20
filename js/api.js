// ===== One place to keep the API address =====
// If the Spring Boot API moves, change ONLY this line.
const API_URL = "http://localhost:8080/api";

// Simple GET helper: fetch data from the API
async function apiGet(path) {
  const response = await fetch(API_URL + path);
  if (!response.ok) throw new Error("GET failed: " + response.status);
  return response.json();
}

// Simple POST helper: send data to the API
async function apiPost(path, data) {
  const response = await fetch(API_URL + path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.log("🔥 Spring error:", errorText);
    throw new Error(`POST failed: ${response.status}`);
  }

  return response.json();
}
