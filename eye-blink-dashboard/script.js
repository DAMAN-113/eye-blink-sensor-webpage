// ================= PAGE SWITCH =================
function showPage(pageId) {
  const pages = document.querySelectorAll(".page");
  pages.forEach(page => page.classList.remove("active-page"));
  document.getElementById(pageId).classList.add("active-page");
}

// ================= ELEMENTS =================
const currentStatus = document.getElementById("currentStatus");
const buzzerStatus = document.getElementById("buzzerStatus");
const liveTime = document.getElementById("liveTime");
const blinkCount = document.getElementById("blinkCount");
const buzzerCount = document.getElementById("buzzerCount");
const alertBox = document.getElementById("alertBox");
const historyTable = document.getElementById("historyTable");

// ================= CHANGE HERE (IMPORTANT) =================
// Agar blink = 1 in 5 sec => ACTIVE
// Agar blink = 0 in 5 sec => DROWSY + buzzer ON

let totalBuzzerBeep = 0;

// SAMPLE previous history data
// 👉 YAHAN apne old journey data change kar sakti ho
const previousHistory = [
  {
    journeyId: "J001",
    date: "2026-03-28",
    startTime: "09:00 AM",
    endTime: "09:30 AM",
    totalBuzzerAlerts: 2
  },
  {
    journeyId: "J002",
    date: "2026-03-27",
    startTime: "11:00 AM",
    endTime: "11:40 AM",
    totalBuzzerAlerts: 1
  }
];

// ================= LOAD PREVIOUS HISTORY =================
function loadHistory() {
  historyTable.innerHTML = "";

  previousHistory.forEach(item => {
    const row = `
      <tr>
        <td>${item.journeyId}</td>
        <td>${item.date}</td>
        <td>${item.startTime}</td>
        <td>${item.endTime}</td>
        <td>${item.totalBuzzerAlerts}</td>
      </tr>
    `;
    historyTable.innerHTML += row;
  });
}

loadHistory();

// ================= CHART =================
const ctx = document.getElementById("blinkChart").getContext("2d");

const blinkChart = new Chart(ctx, {
  type: "line",
  data: {
    labels: [],
    datasets: [{
      label: "Blink in Last 5 Sec",
      data: [],
      borderColor: "#1e3a8a",
      borderWidth: 2,
      tension: 0.3,
      fill: false
    }]
  },
  options: {
    responsive: true,
    scales: {
      y: {
        beginAtZero: true,
        max: 1
      }
    }
  }
});

// ================= LIVE DATA SIMULATION =================
// अभी ke liye random data chal raha hai
// Later sensor data yahin se replace karna hai

function updateLiveData() {
  const now = new Date().toLocaleTimeString();
  liveTime.innerText = now;

  // Random blink 0 or 1
  // 👉 SENSOR DATA AANE PAR IS LINE KO CHANGE KARNA HAI
  let blink = Math.random() > 0.3 ? 1 : 0;

  blinkCount.innerText = blink;

  if (blink >= 1) {
    currentStatus.innerText = "ACTIVE";
    buzzerStatus.innerText = "OFF";
    alertBox.innerHTML = "✅ Person is Active";
    alertBox.style.background = "#d1fae5";
    alertBox.style.color = "#065f46";
  } else {
    currentStatus.innerText = "DROWSY";
    buzzerStatus.innerText = "ON";
    totalBuzzerBeep++;
    buzzerCount.innerText = totalBuzzerBeep;

    alertBox.innerHTML = "⚠ No blink in 5 sec - Person is Sleepy!";
    alertBox.style.background = "#fee2e2";
    alertBox.style.color = "#991b1b";
  }

  blinkChart.data.labels.push(now);
  blinkChart.data.datasets[0].data.push(blink);

  if (blinkChart.data.labels.length > 8) {
    blinkChart.data.labels.shift();
    blinkChart.data.datasets[0].data.shift();
  }

  blinkChart.update();
}

setInterval(updateLiveData, 5000);
updateLiveData();