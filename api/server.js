const express = require("express");
const db = require("./db");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

/* GET students */
app.get("/students", (req, res) => {
  db.query("SELECT * FROM students", (err, result) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.json(result);
    }
  });
});

/* POST student */
app.post("/students", (req, res) => {
  const { name, email, age } = req.body;

  const sql = "INSERT INTO students (name,email,age) VALUES (?,?,?)";

  db.query(sql, [name, email, age], (err, result) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.json({ message: "Student added", id: result.insertId });
    }
  });
});

/* DELETE student */
app.delete("/students/:id", (req, res) => {
  const id = req.params.id;

  db.query("DELETE FROM students WHERE id=?", [id], (err) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.json({ message: "Student deleted" });
    }
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});