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

/* APPS DATA */
let apps = [
  { id: 1, name: "Main Web Server", cloud: "AWS", version: "1.0", dependencies: ["Node.js"], tags: ["web", "prod"], category: "Compute", usageCount: 120 },
  { id: 2, name: "Customer Database", cloud: "Azure", version: "2.1", dependencies: ["SQL"], tags: ["db", "backend"], category: "Database", usageCount: 300 },
  { id: 3, name: "Data Analytics Pipeline", cloud: "GCP", version: "1.5", dependencies: ["Python", "Spark"], tags: ["analytics"], category: "Analytics", usageCount: 45 },
  { id: 4, name: "Authentication Service", cloud: "AWS", version: "3.0", dependencies: ["Redis"], tags: ["auth", "security"], category: "Security", usageCount: 500 },
  { id: 5, name: "Payment Gateway", cloud: "Azure", version: "1.2", dependencies: ["Stripe API"], tags: ["finance"], category: "Finance", usageCount: 890 },
  { id: 6, name: "Machine Learning Model", cloud: "GCP", version: "1.0", dependencies: ["TensorFlow"], tags: ["ai", "ml"], category: "AI", usageCount: 12 },
  { id: 7, name: "Content Delivery Network", cloud: "AWS", version: "1.1", dependencies: [], tags: ["cdn", "media"], category: "Network", usageCount: 950 },
  { id: 8, name: "Backup Storage", cloud: "Azure", version: "1.0", dependencies: [], tags: ["storage", "backup"], category: "Storage", usageCount: 5 }
];
let nextId = 9;

/* GET APPS (Search, Filter) */
app.get("/apps", (req, res) => {
  let result = apps;
  const { search, cloud, category, tag } = req.query;

  if (search) {
    result = result.filter(a => a.name.toLowerCase().includes(search.toLowerCase()));
  }
  if (cloud) {
    result = result.filter(a => a.cloud === cloud);
  }
  if (category) {
    result = result.filter(a => a.category === category);
  }
  if (tag) {
    result = result.filter(a => a.tags.includes(tag));
  }
  res.json(result);
});

/* ADD APP */
app.post("/apps", (req, res) => {
  const { name, cloud, version, dependencies, tags, category } = req.body;
  if (!name || !cloud) return res.json({ success: false, message: "Name and Cloud required" });

  const newApp = {
    id: nextId++,
    name,
    cloud,
    version: version || "1.0",
    dependencies: dependencies ? dependencies.split(",").map(d => d.trim()).filter(Boolean) : [],
    tags: tags ? tags.split(",").map(t => t.trim()).filter(Boolean) : [],
    category: category || "Uncategorized",
    usageCount: 0
  };
  apps.push(newApp);
  res.json({ success: true, app: newApp });
});

/* UPDATE APP */
app.put("/apps/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const appIndex = apps.findIndex(a => a.id === id);
  if (appIndex === -1) return res.status(404).json({ success: false, message: "App not found" });

  const { name, cloud, version, dependencies, tags, category } = req.body;
  
  apps[appIndex] = {
    ...apps[appIndex],
    name: name || apps[appIndex].name,
    cloud: cloud || apps[appIndex].cloud,
    version: version || apps[appIndex].version,
    dependencies: dependencies ? (Array.isArray(dependencies) ? dependencies : dependencies.split(",").map(d => d.trim()).filter(Boolean)) : apps[appIndex].dependencies,
    tags: tags ? (Array.isArray(tags) ? tags : tags.split(",").map(t => t.trim()).filter(Boolean)) : apps[appIndex].tags,
    category: category || apps[appIndex].category
  };
  res.json({ success: true, app: apps[appIndex] });
});

/* DELETE APP */
app.delete("/apps/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const initialLength = apps.length;
  apps = apps.filter(a => a.id !== id);
  if (apps.length === initialLength) return res.status(404).json({ success: false, message: "App not found" });
  res.json({ success: true });
});

/* USE APP (Analytics increment) */
app.post("/apps/:id/use", (req, res) => {
  const id = parseInt(req.params.id);
  const appItem = apps.find(a => a.id === id);
  if (!appItem) return res.status(404).json({ success: false, message: "App not found" });
  
  appItem.usageCount++;
  res.json({ success: true, usageCount: appItem.usageCount });
});

/* GET ANALYTICS */
app.get("/analytics", (req, res) => {
  // Most used apps (top 5)
  const sortedApps = [...apps].sort((a, b) => b.usageCount - a.usageCount);
  res.json(sortedApps.slice(0, 5));
});

/* GET RECOMMENDATIONS */
app.get("/recommendations", (req, res) => {
  // Simple recommendation: return 3 highly used apps
  const sortedApps = [...apps].sort((a, b) => b.usageCount - a.usageCount);
  res.json(sortedApps.slice(0, 3));
});

/* PORT */
const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});