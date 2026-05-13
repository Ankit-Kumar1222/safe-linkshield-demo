const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Safe LinkShield Demo API is running");
});

app.post("/analyze", (req, res) => {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({ error: "URL is required" });
  }

  const reasons = [];
  let riskScore = 0;

  if (!url.startsWith("https://")) {
    riskScore += 20;
    reasons.push("URL does not use HTTPS");
  }

  if (url.includes("@")) {
    riskScore += 25;
    reasons.push("URL contains @ symbol");
  }

  if (url.includes("login") || url.includes("verify") || url.includes("password")) {
    riskScore += 20;
    reasons.push("URL contains suspicious keyword");
  }

  res.json({
    url,
    riskScore,
    riskLevel: riskScore >= 25 ? "SUSPICIOUS" : "SAFE",
    reasons
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});