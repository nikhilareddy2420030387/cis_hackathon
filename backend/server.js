const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

/* SERVE FRONTEND */
app.use(express.static(path.join(__dirname, "../frontend")));

/* LOGIN */
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.json({ success: false });
  }

  res.json({ success: true });
});

/* APPS */
let apps = [
  { name: "Main Web Server", cloud: "AWS" },
  { name: "Customer Database", cloud: "Azure" },
  { name: "Data Analytics Pipeline", cloud: "GCP" },
  { name: "Authentication Service", cloud: "AWS" },
  { name: "Payment Gateway", cloud: "Azure" },
  { name: "Machine Learning Model", cloud: "GCP" },
  { name: "Content Delivery Network", cloud: "AWS" },
  { name: "Backup Storage", cloud: "Azure" }
];

app.get("/apps", (req, res) => {
  res.json(apps);
});

app.post("/apps", (req, res) => {
  const { name, cloud } = req.body;

  if (!name || !cloud) {
    return res.json({ success: false });
  }

  apps.push({ name, cloud });
  res.json({ success: true });
});

/* PORT */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});