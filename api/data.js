// api/data.js
import axios from "axios";
import Papa from "papaparse";

export default async function handler(req, res) {
  // >>> PASTE YOUR GOOGLE CSV LINK HERE <<<
  const GOOGLE_CSV_URL =
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vRBNkCLvAJA92K60kF6kh0VTR47i2T2_rn_C9TRWBOb4LRNDpAWg3LnACf2Ac4SeEtlpC2lngJuDUp5/pub?gid=1639207867&single=true&output=csv";

  try {
    const response = await axios.get(GOOGLE_CSV_URL);
    Papa.parse(response.data, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        res.status(200).json(results.data);
      },
      error: (err) => {
        res.status(500).json({ error: "CSV Parsing Failed" });
      },
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch data" });
  }
}
