const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

let jobs = []; // in-memory storage

// GET all jobs
app.get("/jobs", (req, res) => {
  res.json(jobs);
});

// POST a new job
app.post("/jobs", (req, res) => {
  const job = { id: Date.now(), ...req.body };
  jobs.push(job);
  res.status(201).json(job);
});

// DELETE a job
app.delete("/jobs/:id", (req, res) => {
  jobs = jobs.filter((job) => job.id !== Number(req.params.id));
  res.status(204).send();
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));