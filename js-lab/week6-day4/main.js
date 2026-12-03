const API_URL =
  "https://api.open-meteo.com/v1/forecast?latitude=-1.28&longitude=36.82&current=temperature_2m";

const statusEl = document.getElementById("status");
const contentEl = document.getElementById("content");

// Task 1 and Task 2: Fetch data and handle errors
async function loadData(url = API_URL) {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`API returned ${response.status}`);
    }

    const data = await response.json();

    console.log("Fetched API data:", data);

    return data;
  } catch (err) {
    console.error("Failed to load data:", err.message);
    throw err;
  }
}

// Task 3: Render loading, success and error states
async function render() {
  statusEl.textContent = "Loading...";
  contentEl.innerHTML = "";

  try {
    const data = await loadData();

    statusEl.textContent = "";

    contentEl.innerHTML = `
      <h2>Nairobi Weather</h2>
      <p><strong>Temperature:</strong> ${data.current.temperature_2m} ${data.current_units.temperature_2m}</p>
      <p><strong>Time:</strong> ${data.current.time}</p>
      <p><strong>Latitude:</strong> ${data.latitude}</p>
      <p><strong>Longitude:</strong> ${data.longitude}</p>
    `;
  } catch (err) {
    statusEl.textContent = `Error: ${err.message}`;
    contentEl.innerHTML = "";
  }
}

// Task 1: First fetch and inspect the JSON response
loadData().catch(() => {
  console.log("Initial fetch failed.");
});

// Task 2: Test the error handler using an intentionally broken URL
async function testErrorHandling() {
  try {
    await loadData("https://api.open-meteo.com/invalid-endpoint");
  } catch (err) {
    console.log("Error handling test completed.");
  }
}

// Run the three-state UI
render();

// Uncomment this line temporarily to test the broken URL:
testErrorHandling();
