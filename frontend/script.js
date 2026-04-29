let chart;

/* BASE URL (LIVE BACKEND) */
const BASE_URL = "http://localhost:5001";

/* LOGIN */
async function login() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!username || !password) {
    alert("Enter username and password");
    return;
  }

  try {
    const res = await fetch(`${BASE_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ username, password })
    });

    const data = await res.json();

    if (data.success) {
      localStorage.setItem("user", username);

      document.getElementById("loginPage").style.display = "none";
      document.getElementById("appPage").style.display = "block";

      loadApps();
      simulate();
    } else {
      alert("Login failed");
    }

  } catch (err) {
    alert("Backend not connected");
    console.log(err);
  }
}

/* AUTO LOGIN */
window.onload = () => {
  const user = localStorage.getItem("user");

  if (user) {
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("appPage").style.display = "block";

    loadApps();
    simulate();
  }
};

/* LOGOUT */
function logout() {
  localStorage.removeItem("user");
  location.reload();
}

/* ADD APP */
async function addApp() {
  const name = document.getElementById("appName").value;
  const cloud = document.getElementById("cloudType").value;

  await fetch(`${BASE_URL}/apps`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ name, cloud })
  });

  loadApps();
}

/* LOAD APPS */
async function loadApps() {
  const res = await fetch(`${BASE_URL}/apps`);
  const data = await res.json();

  const list = document.getElementById("appList");
  list.innerHTML = "";

  data.forEach(app => {
    const li = document.createElement("li");
    li.innerText = `${app.name} (${app.cloud})`;
    list.appendChild(li);
  });
}

/* CHART */
function simulate() {
  const aws = rand();
  const azure = rand();
  const gcp = rand();

  updateChart(aws, azure, gcp);
}

function rand() {
  return Math.floor(Math.random() * 100);
}

function updateChart(a, b, c) {
  const ctx = document.getElementById("cloudChart");

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["AWS", "Azure", "GCP"],
      datasets: [{
        data: [a, b, c]
      }]
    }
  });
}