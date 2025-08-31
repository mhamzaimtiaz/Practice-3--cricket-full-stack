const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "cricket",
  password: "1234",
  port: 5433,
});

async function insertData() {
  try {
    await pool.query(`
      INSERT INTO Coaches (CoachName) VALUES
      ('Ricky Ponting'),
      ('Gary Kirsten'),
      ('Andy Flower')
    `);

    await pool.query(`
      INSERT INTO Leagues (LName, Country, Season) VALUES
      ('IPL', 'India', '2024'),
      ('Big Bash League', 'Australia', '2024'),
      ('PSL', 'Pakistan', '2024')
    `);

    await pool.query(`
      INSERT INTO Teams (TName, CID, LID) VALUES
      ('Mumbai Indians', 1, 1),
      ('Sydney Sixers', 2, 2),
      ('Lahore Qalandars', 3, 3)
    `);

    await pool.query(`
      INSERT INTO Players (PName, DOB, Roles, Nationality, TID) VALUES
      ('Virat Kohli', '1988-11-05', 'Batsman', 'India', 1),
      ('Steve Smith', '1989-06-02', 'Batsman', 'Australia', 2),
      ('Shaheen Afridi', '2000-04-06', 'Bowler', 'Pakistan', 3)
    `);

    await pool.query(`
      INSERT INTO Venues (VName, City, Country, Capacity) VALUES
      ('Wankhede Stadium', 'Mumbai', 'India', 33000),
      ('Sydney Cricket Ground', 'Sydney', 'Australia', 48000),
      ('Gaddafi Stadium', 'Lahore', 'Pakistan', 27000)
    `);

    await pool.query(`
      INSERT INTO Broadcasters (BName, Country) VALUES
      ('Star Sports', 'India'),
      ('Fox Sports', 'Australia'),
      ('PTV Sports', 'Pakistan')
    `);

    await pool.query(`
      INSERT INTO Matches (TID1, TID2, VID, LID, Winner_TeamID, MatchDate) VALUES
      (1, 2, 1, 1, 1, '2024-05-10'),
      (2, 3, 2, 2, 3, '2024-06-15'),
      (1, 3, 3, 3, 1, '2024-07-20')
    `);

    await pool.query(`
      INSERT INTO Match_Broadcasters (MID, BID) VALUES
      (1, 1),
      (2, 2),
      (3, 3)
    `);

    console.log("All tables updated successfully!");
  } catch (err) {
    console.error("Error inserting data:", err.message);
  } finally {
    await pool.end();
  }
}

insertData();
