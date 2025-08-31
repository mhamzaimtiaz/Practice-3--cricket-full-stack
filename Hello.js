const express = require("express");
const { Pool } = require("pg");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const pool = new Pool({
  user: "postgres",
  host: "localhost", 
  database: "cricket",
  password: "1234",
  port: 5433,
});

app.get("/teams", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM Teams");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/matches", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT M.MID, T1.TName AS Team1, T2.TName AS Team2, V.VName AS Venue, M.MatchDate
       FROM Matches M
       JOIN Teams T1 ON M.TID1 = T1.TID
       JOIN Teams T2 ON M.TID2 = T2.TID
       LEFT JOIN Venues V ON M.VID = V.VID;`
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
