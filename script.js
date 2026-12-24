const API_URL = "/api/readings";

async function loadCurrent() {
  const res = await fetch(`${API_URL}/current`);
  const data = await res.json();
  if (data) {
    document.getElementById("current-temp").textContent = data.temperature;
    document.getElementById("current-hum").textContent = data.humidity;
  }
}

async function loadLast24() {
  const res = await fetch(`${API_URL}/last24`);
  const readings = await res.json();
  const tbody = document.getElementById("readings-body");
  tbody.innerHTML = "";

  readings.forEach(r => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${new Date(r.timestamp).toLocaleString()}</td>
      <td>${r.temperature}</td>
      <td>${r.humidity}</td>
      <td><button onclick="deleteReading('${r._id}')">Supprimer</button></td>
    `;
    tbody.appendChild(tr);
  });
}

async function deleteReading(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  loadLast24();
  loadCurrent();
}

document.getElementById("fetch-btn").addEventListener("click", async () => {
  await fetch(`${API_URL}/fetch-now`, { method: "POST" });
  await loadCurrent();
  await loadLast24();
});

// Chargement initial
loadCurrent();
loadLast24();