let chart;

/* LOGIN */
async function login() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!username || !password) {
    alert("Enter username and password");
    return;
  }

  try {
    const res = await fetch("http://127.0.0.1:5000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ username, password })
    });

    const data = await res.json();

    if (data.success) {
      alert("Login success"); // DEBUG

      document.getElementById("loginPage").style.display = "none";
      document.getElementById("appPage").style.display = "block";
      loadApps();
    } else {
      alert("Login failed");
    }

  } catch (err) {
    console.log(err);
    alert("Backend not connected");
  }
}

/* LOGOUT */
function logout() {
  document.getElementById("loginPage").style.display = "block";
  document.getElementById("appPage").style.display = "none";
  document.getElementById("username").value = "";
  document.getElementById("password").value = "";
}

/* ADD APP */
async function addApp() {
  const name = document.getElementById("appName").value.trim();
  const cloud = document.getElementById("cloudType").value;

  if (!name) {
    alert("Enter app name");
    return;
  }

  try {
    const res = await fetch("http://127.0.0.1:5000/apps", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, cloud })
    });
    
    const data = await res.json();
    if (data.success) {
      document.getElementById("appName").value = "";
      loadApps();
    } else {
      alert("Failed to add app");
    }
  } catch (err) {
    console.log(err);
    alert("Backend not connected");
  }
}

/* LOAD APPS */
async function loadApps() {
  try {
    const res = await fetch("http://127.0.0.1:5000/apps");
    const apps = await res.json();
    
    const list = document.getElementById("appList");
    list.innerHTML = "";
    apps.forEach(app => {
      const li = document.createElement("li");
      li.textContent = `${app.name} (${app.cloud})`;
      list.appendChild(li);
    });
    
    updateChart(apps);
  } catch (err) {
    console.log(err);
  }
}

/* UPDATE CHART */
function updateChart(apps) {
  const counts = { AWS: 0, Azure: 0, GCP: 0 };
  apps.forEach(app => {
    if (counts[app.cloud] !== undefined) counts[app.cloud]++;
  });

  const ctx = document.getElementById("cloudChart").getContext("2d");
  
  if (chart) {
    chart.destroy();
  }
  
  chart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["AWS", "Azure", "GCP"],
      datasets: [{
        label: "Apps per Cloud",
        data: [counts.AWS, counts.Azure, counts.GCP],
        backgroundColor: ["#FF9900", "#0089D6", "#4285F4"]
      }]
    },
    options: {
      scales: {
        y: { beginAtZero: true, ticks: { stepSize: 1 } }
      }
    }
  });
}