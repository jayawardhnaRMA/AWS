const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();

// Read the JSON file on every request, so a git push + deploy changes it live.
const sendJson = (file) => (req, res, next) => {
  try {
    const data = fs.readFileSync(path.join(__dirname, "..", "config", file), "utf8");
    res.set("Cache-Control", "no-store");
    res.status(200).json(JSON.parse(data));
  } catch (error) {
    console.log(error);
    res.status(500);
    next(new Error(`Could not read ${file}`));
  }
};

// UI settings / feature flags (colour, title, announcement banner)
router.get("/config", sendJson("app-config.json"));
// latest mobile app version + where to download it
router.get("/version", sendJson("app-version.json"));

module.exports = router;
