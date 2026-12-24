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
  .catch(err => console.error("Erreur MongoDB:", err.message));

// Middlewares
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Routes API
app.use("/api/readings", readingRoutes);

// Fonction de collecte automatique (toutes les heures)
async function fetchAndStore() {
  try {
    const data = await fetchWeather();
    await Reading.create(data);
    console.log("Mesure automatique enregistrée :", data);
  } catch (err) {
    console.error("Erreur collecte auto:", err.message);
  }
}

// Toutes les heures (60 * 60 * 1000 ms)
setInterval(fetchAndStore, 60 * 60 * 1000);

// Démarrage du serveur (0.0.0.0 obligatoire pour Render)
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});
