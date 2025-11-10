const itemsDiv = document.getElementById("items");
const searchInput = document.getElementById("search");
const searchBtn = document.getElementById("search-btn");

async function fetchReports(query = "") {
  // Example using UFO Sightings API
  const url = `https://ufo-api.example.com/sightings?search=${encodeURIComponent(
    query
  )}`;
  const res = await fetch(url);
  const data = await res.json();
  displayItems(data.results);
}

function displayItems(list) {
  itemsDiv.innerHTML = "";
  list.forEach((report) => {
    const div = document.createElement("div");
    div.className = "item";
    div.innerHTML = `
      <h3>${report.title || "Sighting Report"}</h3>
      <p><strong>Date:</strong> ${new Date(
        report.date
      ).toLocaleDateString()}</p>
      <p><strong>Location:</strong> ${report.city}, ${report.state || ""}</p>
      <p>${report.summary}</p>
    `;
    itemsDiv.appendChild(div);
  });
}

searchBtn.addEventListener("click", () => {
  fetchReports(searchInput.value);
});

// initial load
fetchReports();
