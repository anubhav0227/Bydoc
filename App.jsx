// frontend/src/App.jsx
import React, { useState } from "react";
import axios from "axios";

const API = "http://localhost:3333/patients";

export default function App() {
  const [form, setForm] = useState({
    patient_name: "",
    address: "",
    contact_no: "",
    date_of_visit: "",
    doctor_name: "",
  });

  const [patients, setPatients] = useState([]);
  const [doctorFilter, setDoctorFilter] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post(API, form);

    setForm({
      patient_name: "",
      address: "",
      contact_no: "",
      date_of_visit: "",
      doctor_name: "",
    });
  };

  const fetchByDoctor = async () => {
    if (!doctorFilter) return;
    const res = await axios.get(`${API}/${doctorFilter}`);
    setPatients(res.data);
  };

  return (
    <div style={{ width: "80%", margin: "auto", textAlign: "center" }}>
      <h1>🏥 Narayana Hospital - Outpatient Records</h1>

      {/* Add Outpatient Form */}
      <h2>Add New Outpatient</h2>
      <form onSubmit={handleSubmit}>
        {["patient_name", "address", "contact_no", "date_of_visit", "doctor_name"].map((f) => (
          <input
            key={f}
            name={f}
            value={form[f]}
            onChange={handleChange}
            placeholder={f.replace(/_/g, " ").toUpperCase()}
            style={{ margin: "5px", padding: "5px" }}
            required
          />
        ))}
        <button type="submit">Add Outpatient</button>
      </form>

      {/* Filter By Doctor */}
      <h2 style={{ marginTop: "30px" }}>View Patients Assigned to Doctor</h2>
      <input
        value={doctorFilter}
        onChange={(e) => setDoctorFilter(e.target.value)}
        placeholder="Enter Doctor Name"
        style={{ margin: "5px", padding: "5px", width: "50%" }}
      />
      <button onClick={fetchByDoctor}>Search</button>

      {/* Display Table */}
      <table border="1" style={{ width: "100%", marginTop: "20px" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Patient Name</th>
            <th>Address</th>
            <th>Contact No</th>
            <th>Date of Visit</th>
            <th>Doctor Name</th>
          </tr>
        </thead>

        <tbody>
          {patients.map((p) => (
            <tr key={p.patient_id}>
              <td>{p.patient_id}</td>
              <td>{p.patient_name}</td>
              <td>{p.address}</td>
              <td>{p.contact_no}</td>
              <td>{p.date_of_visit}</td>
              <td>{p.doctor_name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
