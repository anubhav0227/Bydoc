const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const db = require("./db");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Create table if not exists
db.query(`
    CREATE TABLE IF NOT EXISTS outpatient_info (
        patient_id INT AUTO_INCREMENT PRIMARY KEY,
        patient_name VARCHAR(100) NOT NULL,
        address VARCHAR(255) NOT NULL,
        contact_no VARCHAR(15) NOT NULL,
        date_of_visit DATE NOT NULL,
        doctor_name VARCHAR(100) NOT NULL
    )
`);

// -------------------------------
// Add new outpatient
// -------------------------------
app.post("/patients", (req, res) => {
    const { patient_name, address, contact_no, date_of_visit, doctor_name } = req.body;

    db.query(
        "INSERT INTO outpatient_info (patient_name, address, contact_no, date_of_visit, doctor_name) VALUES (?,?,?,?,?)",
        [patient_name, address, contact_no, date_of_visit, doctor_name],
        (err) => {
            if (err) res.status(500).send(err);
            else res.send({ message: "Outpatient added successfully" });
        }
    );
});

// ------------------------------------------
// Get patients assigned to a specific doctor
// ------------------------------------------
app.get("/patients/:doctor", (req, res) => {
    const { doctor } = req.params;

    db.query(
        "SELECT * FROM outpatient_info WHERE doctor_name = ?",
        [doctor],
        (err, results) => {
            if (err) res.status(500).send(err);
            else res.send(results);
        }
    );
});

app.listen(3333, () => console.log("Server running on port 3333"));
