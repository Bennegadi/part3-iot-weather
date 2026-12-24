const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const Reading = require("./models/Reading");
const fetchWeather = require("./utils/fetchWeather");
const readingRoutes = require("./routes/readingRoutes");

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/WeatherDB";

// Connexion MongoDB
mongoose.connect(MONGO_URI)
  .then(() => console.log("MongoDB connecté"))
  .catch(err => console.error("Erreur MongoDB:", err));

// Middlewares
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Routes API
app.use("/api/readings", readingRoutes);

// Fonction de collecte automatique
async function fetchAndStore() {
  try {
    const data = await fetchWeather();
    await Reading.create(data);
    console.log("Mesure automatique enregistrée :", data);
  } catch (err) {
    console.error("Erreur collecte auto:", err.message);
  }
}

// Collecte automatique toutes les heures (60 * 60 * 1000 ms)
setInterval(fetchAndStore, 60 * 60 * 1000);

// Démarrage serveur
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});