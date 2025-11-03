const express = require("express");
const router = express.Router();
const axios = require("axios");
// const auth = require("./middleware/auth");
const dotenv = require("dotenv");
dotenv.config();

const ML_API_URL = process.env.ML_API_URL || "http://127.0.0.1:8000/predict"; // FastAPI endpoint

// Analyze text
router.post("/analyze-text", async (req, res) => {
  const { text } = req.body;
  if (!text) {
    return res.status(400).json({ msg: "Text is required" });
  }

  try {
    // ---- Call your ML API ----
    const mlResponse = await axios.post(ML_API_URL, { text });
    const mlResult = mlResponse.data;

    // ---- Call RapidAPI content detector ----
    const rapidApiOptions = {
      method: "GET",
      url: "https://ai-content-detector1.p.rapidapi.com/",
      params: { text },
      headers: {
        "x-rapidapi-key": process.env.RAPIDAPI_KEY,
        "x-rapidapi-host": "ai-content-detector1.p.rapidapi.com",
      },
    };

    const rapidResponse = await axios.request(rapidApiOptions);
    const rapidResult = rapidResponse.data;

    // ---- Combine both results ----
    const combined = {
      text,
      ml_prediction: {
        label: mlResult.label,
        score: (mlResult.score * 100).toFixed(2),
        probs: mlResult.probs,
      },
      ai_detector_result: {
        real_probability: (rapidResult.real_probability * 100).toFixed(2),
        fake_probability: (rapidResult.fake_probability * 100).toFixed(2),
      },
      summary: {
        decision:
          mlResult.label === "FAKE" && rapidResult.fake_probability > 0.5
            ? "Likely Fake"
            : mlResult.label === "REAL" && rapidResult.real_probability > 0.5
            ? "Likely Real"
            : "Inconclusive",
      },
    };

    // Print full detailed result in console
    console.log("Full Analysis Result:");
    console.log(JSON.stringify(combined, null, 2));

    // Send only result + score in response
    res.json({
      result: combined.summary.decision,
      score:
        combined.summary.decision === "Likely Fake"
          ? combined.ai_detector_result.fake_probability
          : combined.ai_detector_result.real_probability,
    });
  } catch (error) {
    console.error("Error analyzing text:", error.message);
    res.status(500).json({ msg: "Error analyzing text", error: error.message });
  }
});

module.exports = router;
