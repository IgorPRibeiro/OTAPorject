const express = require("express");
const cors = require("cors");
const path = require("path");
const app = express();

const PORT = process.env.PORT || 3000;

app.use(cors());

// Servir o manifest
app.get("/manifest.json", (req, res) => {
  res.sendFile(path.join(__dirname, "ota", "manifest.json"));
});

// Servir o bundle JS
app.get("/index.android.bundle", (req, res) => {
  res.sendFile(path.join(__dirname, "ota", "index.android.bundle"));
});

// Servir assets estáticos
app.use("/assets", express.static(path.join(__dirname, "ota", "assets")));

app.listen(PORT, () => {
  console.log(`Servidor OTA rodando em http://10.0.2.2:${PORT}`);
});
