// server.js
import express from "express";
import cors from "cors";
import axios from "axios";
import Papa from "papaparse";

const app = express();
app.use(cors());

// >>> PASTE YOUR CSV LINK INSIDE THE QUOTES BELOW <<<
const GOOGLE_CSV_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vRBNkCLvAJA92K60kF6kh0VTR47i2T2_rn_C9TRWBOb4LRNDpAWg3LnACf2Ac4SeEtlpC2lngJuDUp5/pub?gid=1639207867&single=true&output=csv";

app.get("/api/data", async (req, res) => {
  try {
    const response = await axios.get(GOOGLE_CSV_URL);
    Papa.parse(response.data, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        res.json(results.data);
      },
    });
  } catch (error) {
    console.error("Backend Error:", error.message);
    res.status(500).json({ error: "Failed to fetch data" });
  }
});

app.listen(3000, () => {
  console.log("Backend running on http://localhost:3000");
});

export default app;
