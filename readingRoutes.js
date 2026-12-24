const express = require("express");
const router = express.Router();
const Reading = require("../models/Reading");
const fetchWeather = require("../utils/fetchWeather");

// POST /api/readings/fetch-now : Récupérer et enregistrer une nouvelle mesure
router.post("/fetch-now", async (req, res) => {
  try {
    const data = await fetchWeather();
    const reading = new Reading(data);
    await reading.save();
    res.status(201).json(reading);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/readings/current : Dernière mesure
router.get("/current", async (req, res) => {
  try {
    const reading = await Reading.findOne().sort({ timestamp: -1 });
    res.json(reading);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/readings/last24 : Mesures des dernières 24 heures
router.get("/last24", async (req, res) => {
  try {
    const since = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const readings = await Reading.find({ timestamp: { $gte: since } }).sort({ timestamp: -1 });
    res.json(readings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/readings : Toutes les mesures
router.get("/", async (req, res) => {
  try {
    const readings = await Reading.find().sort({ timestamp: -1 });
    res.json(readings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/readings/:id : Supprimer une mesure
router.delete("/:id", async (req, res) => {
  try {
    await Reading.findByIdAndDelete(req.params.id);
    res.json({ message: "Mesure supprimée" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;