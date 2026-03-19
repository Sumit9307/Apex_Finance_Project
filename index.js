console.log("index.js loaded ✅");

/* ===== CALCULATORS ===== */
const calculators = {
  sip: {
    title: "SIP Calculator",
    fields: [
      { id: "amount", ph: "Monthly Investment (₹)" },
      { id: "rate", ph: "Annual Return (%)" },
      { id: "years", ph: "Years" }
    ],
    calc: () => {
      let P = v("amount"),
        r = v("rate") / 100 / 12,
        n = v("years") * 12;
      let fv = P * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
      return {
        text: `Future Value: ₹${fv.toFixed(2)}`,
        labels: ["Invested", "Returns"],
        data: [P * n, fv - P * n]
      };
    }
  },

  cagr: {
  title: "CAGR Final Corpus Calculator",
  fields: [
    { id: "initial", ph: "Initial Investment (₹)" },
    { id: "rate", ph: "CAGR (%)" },
    { id: "years", ph: "Number of Years" }
  ],
  calc: () => {
    let P = v("initial"),
        r = v("rate") / 100,
        t = v("years");

    let finalValue = P * Math.pow(1 + r, t);

    return {
      text: `Final Corpus: ₹${finalValue.toFixed(2)}`,
      labels: ["Initial Investment", "Growth"],
      data: [P, finalValue - P]
    };
  }
  },

  emi: {
    title: "EMI Calculator",
    fields: [
      { id: "principal", ph: "Loan Amount (₹)" },
      { id: "rate", ph: "Interest Rate (%)" },
      { id: "years", ph: "Years" }
    ],
    calc: () => {
      let P = v("principal"),
        r = v("rate") / 100 / 12,
        n = v("years") * 12;
      let emi = (P * r * Math.pow(1 + r, n)) /
                (Math.pow(1 + r, n) - 1);
      return {
        text: `Monthly EMI: ₹${emi.toFixed(2)}`,
        labels: ["Principal", "Interest"],
        data: [P, emi * n - P]
      };
    }
  },

  si: {
    title: "Simple Interest",
    fields: [
      { id: "principal", ph: "Principal (₹)" },
      { id: "rate", ph: "Rate (%)" },
      { id: "years", ph: "Years" }
    ],
    calc: () => {
      let P = v("principal"),
        r = v("rate") / 100,
        t = v("years");
      let si = P * r * t;
      return {
        text: `Simple Interest: ₹${si.toFixed(2)}`,
        labels: ["Principal", "Interest"],
        data: [P, si]
      };
    }
  },

  ci: {
    title: "Compound Interest",
    fields: [
      { id: "principal", ph: "Principal (₹)" },
      { id: "rate", ph: "Rate (%)" },
      { id: "years", ph: "Years" }
    ],
    calc: () => {
      let P = v("principal"),
        r = v("rate") / 100,
        n = v("years");
      let A = P * Math.pow(1 + r, n);
      return {
        text: `Future Value: ₹${A.toFixed(2)}`,
        labels: ["Principal", "Interest"],
        data: [P, A - P]
      };
    }
  },

  tax: {
    title: "Tax Calculator",
    fields: [
      { id: "income", ph: "Annual Income (₹)" },
      { id: "deduction", ph: "Deductions (₹)" }
    ],
    calc: () => {
      let inc = v("income"),
        ded = v("deduction");
      let taxable = inc - ded;
      let tax = 0;

      if (taxable <= 250000) tax = 0;
      else if (taxable <= 500000)
        tax = (taxable - 250000) * 0.05;
      else if (taxable <= 1000000)
        tax = 12500 + (taxable - 500000) * 0.2;
      else
        tax = 112500 + (taxable - 1000000) * 0.3;

      return {
        text: `Estimated Tax: ₹${tax.toFixed(2)}`,
        labels: ["Tax", "Take Home"],
        data: [tax, taxable - tax]
      };
    }
  },

  inflation: {
    title: "Inflation Calculator",
    fields: [
      { id: "amount", ph: "Current Value (₹)" },
      { id: "rate", ph: "Inflation Rate (%)" },
      { id: "years", ph: "Years" }
    ],
    calc: () => {
      let amt = v("amount"),
        r = v("rate") / 100,
        t = v("years");
      let fv = amt / Math.pow(1 + r, t);
      return {
        text: `Future Value: ₹${fv.toFixed(2)}`,
        labels: ["Value Lost", "Remaining"],
        data: [amt - fv, fv]
      };
    }
  },

  retirement: {
    title: "Retirement Planner",
    fields: [
      { id: "monthly", ph: "Monthly Investment (₹)" },
      { id: "rate", ph: "Expected Return (%)" },
      { id: "years", ph: "Years until Retirement" },
      { id: "expense", ph: "Expected Monthly Expense (₹)" }
    ],
    calc: () => {
      let P = v("monthly"),
        r = v("rate") / 100 / 12,
        n = v("years") * 12;
      let corpus = P * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
      return {
        text: `Expected Corpus: ₹${corpus.toFixed(2)}`,
        labels: ["Corpus", "Total Investment"],
        data: [corpus, P * n]
      };
    }
  },

  homeLoan: {
  title: "Home Loan Calculator",
  fields: [
    { id: "principal", ph: "Loan Amount (₹)" },
    { id: "rate", ph: "Interest Rate (%)" },
    { id: "years", ph: "Loan Tenure (Years)" }
  ],
  calc: () => {
    let P = v("principal"),
        r = v("rate") / 100 / 12,
        n = v("years") * 12;

    let emi =
      (P * r * Math.pow(1 + r, n)) /
      (Math.pow(1 + r, n) - 1);

    let totalPayable = emi * n;
    let interest = totalPayable - P;

    return {
      text: `Monthly EMI: ₹${emi.toFixed(2)}`,
      labels: ["Principal", "Interest"],
      data: [P, interest]
    };
    }
    },

    education: {
  title: "Education Planning Calculator",
  fields: [
    { id: "goal", ph: "Future Education Cost (₹)" },
    { id: "years", ph: "Years to Save" },
    { id: "rate", ph: "Expected Return (%)" }
  ],
  calc: () => {
    let goal = v("goal"),
        years = v("years"),
        rate = v("rate") / 100;

    let presentValue = goal / Math.pow(1 + rate, years);
    let monthlySaving = presentValue / (years * 12);

    return {
      text: `Required Monthly Saving: ₹${monthlySaving.toFixed(2)}`,
      labels: ["Total Saving", "Growth"],
      data: [presentValue, goal - presentValue]
    };
    }
    },

    creditCard: {
  title: "Credit Card Payoff Calculator",
  fields: [
    { id: "balance", ph: "Outstanding Balance (₹)" },
    { id: "rate", ph: "Annual Interest Rate (%)" },
    { id: "payment", ph: "Monthly Payment (₹)" }
  ],
  calc: () => {
    let balance = v("balance"),
        r = v("rate") / 100 / 12,
        payment = v("payment");

    let months = 0;
    let totalPaid = 0;

    while (balance > 0 && months < 600) {
      balance = balance + balance * r - payment;
      totalPaid += payment;
      months++;
    }

    return {
      text: `Time to Payoff: ${months} months`,
      labels: ["Total Paid", "Interest Paid"],
      data: [totalPaid, totalPaid - v("balance")]
    };
    }
    },

  netWorth: {
    title: "Net Worth Calculator",
    fields: [
      { id: "assets", ph: "Total Assets (₹)" },
      { id: "liabilities", ph: "Total Liabilities (₹)" }
    ],
    calc: () => {
      let A = v("assets"),
        L = v("liabilities");
      return {
        text: `Net Worth: ₹${(A - L).toFixed(2)}`,
        labels: ["Liabilities", "Net Worth"],
        data: [L, A - L]
      };
    }
  },

  goalPlanner: {
  title: "Goal Planner",
  fields: [
    { id: "goalAmount", ph: "Goal Amount Today (₹)" },
    { id: "years", ph: "Years to Achieve Goal" },
    { id: "returnRate", ph: "Expected Return (%)" },
    { id: "inflationRate", ph: "Inflation Rate (%)" }
  ],
  calc: () => {

    let goal = v("goalAmount");
    let years = v("years");
    let returnRate = v("returnRate") / 100;
    let inflation = v("inflationRate") / 100;

    // Adjust goal for inflation
    let futureGoal = goal * Math.pow(1 + inflation, years);

    // Monthly SIP calculation
    let monthlyRate = returnRate / 12;
    let totalMonths = years * 12;

    let sip = futureGoal /
      (((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate) * (1 + monthlyRate));

    let totalInvested = sip * totalMonths;
    let wealthGain = futureGoal - totalInvested;

    return {
      text: `Required Monthly SIP: ₹${sip.toFixed(2)}`,
      labels: ["Total Invested", "Wealth Gain"],
      data: [totalInvested, wealthGain]
    };
   }
  },

  xirrCorpus: {
  title: "XIRR Future Value Calculator",
  fields: [
    { id: "investment", ph: "Total Investment (₹)" },
    { id: "xirrRate", ph: "XIRR (%)" },
    { id: "years", ph: "Investment Duration (Years)" }
  ],
  calc: () => {

    let P = v("investment");
    let r = v("xirrRate") / 100;
    let t = v("years");

    let futureValue = P * Math.pow(1 + r, t);
    let gain = futureValue - P;

    return {
      text: `Future Corpus: ₹${futureValue.toFixed(2)}`,
      labels: ["Invested", "Gain"],
      data: [P, gain]
    };
    }
   },

  swp: {
  title: "SWP Calculator (Systematic Withdrawal Plan)",
  fields: [
    { id: "corpus", ph: "Initial Investment (₹)" },
    { id: "withdrawal", ph: "Monthly Withdrawal (₹)" },
    { id: "rate", ph: "Expected Annual Return (%)" },
    { id: "years", ph: "Withdrawal Duration (Years)" }
  ],
  calc: () => {

    let corpus = v("corpus");
    let monthlyWithdrawal = v("withdrawal");
    let annualRate = v("rate") / 100;
    let years = v("years");

    let monthlyRate = annualRate / 12;
    let months = years * 12;

    let remaining = corpus;
    let totalWithdrawn = 0;

    for (let i = 0; i < months; i++) {
      remaining = remaining * (1 + monthlyRate);
      remaining -= monthlyWithdrawal;

      if (remaining <= 0) {
        remaining = 0;
        break;
      }

      totalWithdrawn += monthlyWithdrawal;
    }

    return {
      text: `Remaining Corpus: ₹${remaining.toFixed(2)}`,
      labels: ["Total Withdrawn", "Remaining Corpus"],
      data: [totalWithdrawn, remaining]
    };
  }
},

lumpsum: {
  title: "Lumpsum Investment Calculator",
  fields: [
    { id: "principal", ph: "Investment Amount (₹)" },
    { id: "rate", ph: "Expected Annual Return (%)" },
    { id: "years", ph: "Investment Duration (Years)" }
  ],
  calc: () => {

    let P = v("principal");
    let r = v("rate") / 100;
    let t = v("years");

    let futureValue = P * Math.pow(1 + r, t);
    let gain = futureValue - P;

    return {
      text: `Future Value: ₹${futureValue.toFixed(2)}`,
      labels: ["Invested Amount", "Estimated Returns"],
      data: [P, gain]
    };
  }
}
};

/* ===== SHARED FUNCTIONS ===== */
let current, chart;

function v(id) {
  return parseFloat(document.getElementById(id)?.value) || 0;
}

function openCalc(name) {
  current = calculators[name];

  // Set title
  document.getElementById("calc-title").innerText = current.title;

  // Build inputs
  const inp = document.getElementById("calc-inputs");
  inp.innerHTML = "";

  current.fields.forEach(f => {
    const input = document.createElement("input");
    input.id = f.id;
    input.placeholder = f.ph;
    inp.appendChild(input);
  });

  // Hide calculator menu
  document.getElementById("calculators").style.display = "none";

  // Show calculator page FIRST
  const calcPage = document.getElementById("calc-page");
  calcPage.style.display = "block";

  // Trigger animation
  setTimeout(() => {
    calcPage.classList.add("show");
  }, 50);

  // Clear previous result & chart
  document.getElementById("calc-result").innerText = "";
  if (chart) chart.destroy();
}

function closeCalc() {
  const calcPage = document.getElementById("calc-page");

  // Remove animation class
  calcPage.classList.remove("show");

  // Wait for animation to finish
  setTimeout(() => {
    calcPage.style.display = "none";
    document.getElementById("calculators").style.display = "block";
  }, 500);

  if (chart) chart.destroy();
}


function performCalc() {
  let res = current.calc();
  document.getElementById("calc-result").innerText = res.text;

  let ctx = document.getElementById("calc-chart").getContext("2d");
  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: res.labels,
      datasets: [{ data: res.data,
      backgroundColor: ["#0072ff", "#ffd200"],
      hoverOffset: 10
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      animation: {
        duration: 1500, // change to 800 (fast) or 2500 (slow)
        easing: "easeOutQuart"
      },
      cutout: "60%",
      plugins: {
        legend: {
          position: "bottom"
        }
      },
      tooltip: {
          callbacks: {
            label: function(context) {
              let total = context.dataset.data.reduce((a, b) => a + b, 0);
              let value = context.raw;
              let percentage = ((value / total) * 100).toFixed(2);

              return `${context.label}: ₹${value.toFixed(2)} (${percentage}%)`;
            }
          }
        }
    }
  });
}
function downloadCSV() {
  let res = current.calc();
  let csv = "Label,Value\n";
  res.labels.forEach((l, i) => {
    csv += `${l},${res.data[i]}\n`;
  });

  let blob = new Blob([csv], { type: "text/csv" });
  let link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `${current.title.replace(/\s/g, "_")}.csv`;
  link.click();
}

/* ===== AI CHATBOT ===== */
let chatOpen = false;
let chatZoomed = false;

function toggleChat() {
  const chat = document.getElementById("chatbot");

  if (!chat) {
    console.error("❌ chatbot element not found");
    return;
  }

  chatOpen = !chatOpen;
  chat.style.display = chatOpen ? "flex" : "none";
}

function toggleChatZoom() {
  const chat = document.getElementById("chatbot");
  const btn = document.getElementById("chat-zoom-btn");

  chatZoomed = !chatZoomed;
  chat.classList.toggle("zoomed", chatZoomed);
  btn.innerText = chatZoomed ? "🗗" : "⛶";
}

function addMessage(text, type) {
  const msg = document.createElement("div");
  msg.className = `msg ${type}`;
  msg.innerText = text;
  document.getElementById("chat-messages").appendChild(msg);
  msg.scrollIntoView({ behavior: "smooth" });
}

async function sendMessage() {
  const input = document.getElementById("chat-input");
  const text = input.value.trim();
  if (!text) return;

  addMessage(text, "user");
  input.value = "";
  addMessage("Thinking…", "bot");

  try {
    const token = localStorage.getItem("token");

    const response = await fetch("http://localhost:5000/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": token
      },
      body: JSON.stringify({ message: text })
    });

    const data = await response.json();
    document.querySelector(".bot:last-child").innerText = data.reply;
  } catch (e) {
    document.querySelector(".bot:last-child").innerText =
      "⚠️ Unable to connect to AI service.";
  }
}


const homeSections = document.querySelectorAll(
  ".hero, .why, .ai, footer"
);
const calculatorsSection = document.getElementById("calculators");
const newsPage = document.getElementById("newsPage");
const stocksPage = document.getElementById("stocksPage");

/* ---------- PAGE SWITCHING ---------- */
function showHome() {
  newsPage.classList.remove("active");
  calculatorsSection.style.display = "none";

  homeSections.forEach(sec => (sec.style.display = "block"));
  window.scrollTo(0, 0);
}

function showCalculators() {
  newsPage.classList.remove("active");
  homeSections.forEach(sec => (sec.style.display = "none"));

  calculatorsSection.style.display = "block";
  window.scrollTo(0, 0);
}

function showNews() {
  homeSections.forEach(sec => (sec.style.display = "none"));
  calculatorsSection.style.display = "none";
  stocksPage.classList.remove("active");

  newsPage.classList.add("active");
  fetchFinanceNews();
  window.scrollTo(0, 0);
}

function showStocks() {
  homeSections.forEach(sec => (sec.style.display = "none"));
  calculatorsSection.style.display = "none";
  newsPage.classList.remove("active");

  stocksPage.classList.add("active");
  fetchStockPrices();
  window.scrollTo(0, 0);
}

document.addEventListener("DOMContentLoaded", showHome);

/* ---------- FETCH FINANCE NEWS ---------- */
async function fetchFinanceNews() {
  const container = document.getElementById("news-container");
  container.innerHTML = "<p>Loading latest finance news...</p>";

  try {
    const res = await fetch("http://localhost:5000/api/finance-news");
    const news = await res.json();

    container.innerHTML = "";

    news.slice(0, 10).forEach(article => {
      const card = document.createElement("div");
      card.className = "news-card";

      card.innerHTML = `
        <h3>${article.title}</h3>
        <p>${article.description || "No description available."}</p>
        <a href="${article.link}" target="_blank">Read Full Article →</a>
      `;

      container.appendChild(card);
    });
  } catch (err) {
    container.innerHTML = "⚠️ Failed to load finance news.";
  }
}


/* ---------- PAGE SWITCHING ---------- */
function showHome() {
  newsPage.classList.remove("active");
  calculatorsSection.style.display = "none";

  homeSections.forEach(sec => (sec.style.display = "block"));
  window.scrollTo(0, 0);
}

function showCalculators() {
  newsPage.classList.remove("active");
  homeSections.forEach(sec => (sec.style.display = "none"));

  calculatorsSection.style.display = "block";
  window.scrollTo(0, 0);
}

function showNews() {
  homeSections.forEach(sec => (sec.style.display = "none"));
  calculatorsSection.style.display = "none";
  stocksPage.classList.remove("active");

  newsPage.classList.add("active");
  fetchFinanceNews();
  window.scrollTo(0, 0);
}

/* ---------- FETCH FINANCE NEWS ---------- */
async function fetchFinanceNews() {
  const container = document.getElementById("news-container");
  container.innerHTML = "<p>Loading latest finance news...</p>";

  try {
    const res = await fetch("http://localhost:5000/api/finance-news");
    const news = await res.json();

    container.innerHTML = "";

    news.slice(0, 10).forEach(article => {
      const card = document.createElement("div");
      card.className = "news-card";

      card.innerHTML = `
        <h3>${article.title}</h3>
        <p>${article.description || "No description available."}</p>
        <a href="${article.link}" target="_blank">Read Full Article →</a>
      `;

      container.appendChild(card);
    });
  } catch (err) {
    container.innerHTML = "⚠️ Failed to load finance news.";
  }
}

/* ====== AUTH MODAL FUNCTIONS ====== */
function openLogin() {
  document.getElementById("loginModal").style.display = "block";
}

function closeLogin() {
  document.getElementById("loginModal").style.display = "none";
}

function openSignup() {
  document.getElementById("signupModal").style.display = "block";
}

function closeSignup() {
  document.getElementById("signupModal").style.display = "none";
}

function switchToSignup() {
  closeLogin();
  openSignup();
}

function switchToLogin() {
  closeSignup();
  openLogin();
}

// Close modal when clicking outside
window.onclick = function(event) {
  if (event.target.classList.contains("modal")) {
    event.target.style.display = "none";
  }
}

/* ====== AUTH MODAL FUNCTIONS ====== */
function openLogin() {
  document.getElementById("loginModal").style.display = "block";
}

function closeLogin() {
  document.getElementById("loginModal").style.display = "none";
}

function openSignup() {
  document.getElementById("signupModal").style.display = "block";
}

function closeSignup() {
  document.getElementById("signupModal").style.display = "none";
}

function switchToSignup() {
  closeLogin();
  openSignup();
}

function switchToLogin() {
  closeSignup();
  openLogin();
}

// Close modal when clicking outside
window.onclick = function(event) {
  if (event.target.classList.contains("modal")) {
    event.target.style.display = "none";
  }
}

/* ====== AUTH API HANDLERS ====== */
async function handleSignup(event) {
  event.preventDefault();
  
  const name = document.getElementById("signupName").value;
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;
  const confirmPassword = document.getElementById("signupConfirm").value;

  if (password !== confirmPassword) {
    alert("Passwords do not match!");
    return;
  }

  try {
    const response = await fetch("http://localhost:5000/api/auth/signup", {
      method: "POST",
      headers: {
       "Content-Type": "application/json"
     },
     body: JSON.stringify({ name, email, password })
    });

    const data = await response.json();

    if (response.ok) {
      alert("Account created successfully! Please login.");
      switchToLogin();
      // Clear form
      document.getElementById("signupForm").reset();
    } 
    else {
      alert(data.message || "Signup failed!");
    }
  } catch (error) {
    alert("Error connecting to server!");
  }
}

async function handleLogin(event) {
  event.preventDefault();
  
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  try {
    const response = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

   const data = await response.json();

   if (response.ok) {
      // Store token and user info
      localStorage.setItem("token", data.token);
      localStorage.setItem("userName", data.user.name);
      localStorage.setItem("userEmail", data.user.email);
      
      alert("Login successful!");
      closeLogin();
      updateAuthUI();
      
      // Clear form
      document.getElementById("loginForm").reset();
    } else {
      alert(data.message || "Login failed!");
    }
  } catch (error) {
    alert("Error connecting to server!");
  }
}

function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("userName");
  updateAuthUI();
  alert("Logged out successfully!");
}

function updateAuthUI() {
  const token = localStorage.getItem("token");
  const userName = localStorage.getItem("userName");
  const authButtons = document.getElementById("auth-buttons");
  const userMenu = document.getElementById("user-menu");

  if (token) {
    authButtons.style.display = "none";
    userMenu.style.display = "flex";
    document.getElementById("user-name").textContent = "Hello, " + userName;
  } else {
    authButtons.style.display = "flex";
    userMenu.style.display = "none";
  }
}

// Check auth status on page load
document.addEventListener("DOMContentLoaded", updateAuthUI);

/* ===== PDF REPORT GENERATION ===== */
function downloadPDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  
  // Get user info
  const userName = localStorage.getItem("userName") || "Guest User";
  
  // Get calculation result
  let res = current.calc();
  const calcTitle = current.title;
  
  // Get input values
  let inputValues = [];
  current.fields.forEach(f => {
    const el = document.getElementById(f.id);
    if (el) {
      inputValues.push({ label: f.ph.replace(" (₹)", "").replace(" (%)", ""), value: el.value });
    }
  });
  
  // Colors
  const primaryColor = [56, 189, 248];
  const darkColor = [15, 23, 42];
  
  // Header background
  doc.setFillColor(...primaryColor);
  doc.rect(0, 0, 210, 40, 'F');
  
  // Title
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.setFont("helvetica", "bold");
  doc.text("Apex Finance", 20, 20);
  
  doc.setFontSize(12);
  doc.setFont("helvetica", "normal");
  doc.text("Financial Calculation Report", 20, 30);
  
  // User Info Section
  doc.setTextColor(...darkColor);
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("User Information", 20, 55);
  
  doc.setDrawColor(...primaryColor);
  doc.setLineWidth(0.5);
  doc.line(20, 58, 190, 58);
  
  doc.setFontSize(11);
  doc.setFont("helvetica", "normal");
  doc.text(`Name: ${userName}`, 20, 68);
  doc.text(`Report Generated: ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}`, 20, 76);
  
  // Calculation Details Section
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("Calculation Details", 20, 92);
  doc.line(20, 95, 190, 95);
  
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.text(`Calculator: ${calcTitle}`, 20, 107);
  
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  let yPos = 117;
  
  // Input values
  inputValues.forEach(item => {
    doc.text(`${item.label}: ${item.value || "N/A"}`, 20, yPos);
    yPos += 8;
  });
  
  // Result
  yPos += 5;
  doc.setFillColor(240, 245, 255);
  doc.roundedRect(20, yPos, 170, 25, 3, 3, 'F');
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...primaryColor);
  doc.text("Result:", 25, yPos + 10);
  doc.setFontSize(14);
  doc.text(res.text, 25, yPos + 18);
  
  yPos += 40;
  
  // Chart Data Section
  doc.setTextColor(...darkColor);
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("Breakdown", 20, yPos);
  doc.line(20, yPos + 3, 190, yPos + 3);
  
  yPos += 15;
  doc.setFontSize(11);
  doc.setFont("helvetica", "normal");
  
  // Calculate total and percentages
  let total = res.data.reduce((a, b) => a + b, 0);
  res.labels.forEach((label, i) => {
    let value = res.data[i];
    let percentage = ((value / total) * 100).toFixed(2);
    doc.text(`${label}: ₹${value.toFixed(2)} (${percentage}%)`, 25, yPos);
    yPos += 8;
  });
  
  // Add doughnut chart as image
  yPos += 10;
  const chartCanvas = document.getElementById("calc-chart");
  if (chartCanvas) {
    try {
      const chartImg = chartCanvas.toDataURL("image/png", 1.0);
      doc.addImage(chartImg, "PNG", 60, yPos, 90, 90);
    } catch (e) {
      console.log("Could not add chart to PDF");
    }
  }
  
  // Footer
  const pageHeight = doc.internal.pageSize.height;
  doc.setFontSize(9);
  doc.setTextColor(150, 150, 150);
  doc.text("Generated by Apex Finance - Smart Financial Dashboard", 20, pageHeight - 15);
  doc.text("Thank you for using our services!", 20, pageHeight - 10);
  
  // Save the PDF
  doc.save(`${calcTitle.replace(/\s/g, "_")}_Report.pdf`);
}

/* ===== STOCK MARKET FUNCTIONS ===== */
// Using backend API to avoid CORS issues
const stockSymbols = ['TCS.NS', 'INFY.NS', 'RELIANCE.NS', 'HDFCBANK.NS', 'ITC.NS', 'SBIN.NS', 'WIPRO.NS', 'BAJFINANCE.NS'];

// USD to INR exchange rate (configurable)


/**
 * Convert USD price to INR
 * @param {number} usdPrice - Price in USD
 * @returns {number} Price in INR
 */
function formatPrice(price) {
  return price;
}

/**
 * Format price in INR with rupee symbol
 * @param {number} usdPrice - Price in USD
 * @returns {string} Formatted price in INR
 */
function formatPriceINR(price) {
  return `₹${price.toFixed(2)}`;
}

/**
 * Format change value in INR
 * @param {number} usdChange - Change value in USD
 * @returns {object} Formatted change in INR and percentage
 */
function formatChange(change, changePercent) {
  const changeValue = change;
  const changeSign = inrChange >= 0 ? '+' : '';
  return {
    sign: changeSign,
    value: `${changeSign}₹${inrChange.toFixed(2)}`,
    percent: usdChangePercent !== undefined ? `${changeSign}${usdChangePercent.toFixed(2)}%` : ''
  };
}

async function fetchStockPrices() {
  try {
    // Fetch all stocks at once using the backend API
    const response = await fetch(`http://localhost:5000/api/stocks?symbols=${stockSymbols.join(',')}`);
    const stocks = await response.json();
    
    stocks.forEach(stock => {
      const priceEl = document.getElementById(`price-${stock.symbol}`);
      if (priceEl) {
        if (stock.error) {
          priceEl.innerHTML = '<span class="stock-error">Error</span>';
        } else {
          const changeClass = stock.change >= 0 ? 'positive' : 'negative';
          const changeInfo = formatChange(stock.change, stock.changePercent);
          priceEl.innerHTML = `
            <span class="stock-value">${formatPriceINR(stock.price)}</span>
            <span class="stock-change ${changeClass}">${changeInfo.value} (${changeInfo.percent})</span>
          `;
        }
      }
    });
  } catch (error) {
    console.error("Error fetching stocks:", error);
    // Show error state for all stocks
    stockSymbols.forEach(symbol => {
      const priceEl = document.getElementById(`price-${symbol}`);
      if (priceEl) {
        priceEl.innerHTML = '<span class="stock-error">Connection Error</span>';
      }
    });
  }
}

async function searchStock() {
  const searchInput = document.getElementById('stockSearch').value.trim().toUpperCase();
  const resultDiv = document.getElementById('stock-result');
  
  if (!searchInput) {
    resultDiv.innerHTML = '<p class="error">Please enter a stock symbol</p>';
    return;
  }
  
  resultDiv.innerHTML = '<p class="loading">Searching...</p>';
  
  try {
    const response = await fetch(`http://localhost:5000/api/stock/${searchInput}`);
    const stock = await response.json();
    
    if (stock.price) {
      const changeClass = stock.change >= 0 ? 'positive' : 'negative';
      const changeInfo = formatChange(stock.change, stock.changePercent);
      
      resultDiv.innerHTML = `
        <div class="search-result-card">
          <div class="search-result-header">
            <h3>${stock.name}</h3>
            <span class="search-symbol">${stock.symbol}</span>
          </div>
          <div class="search-result-price">
            <span class="price">${formatPriceINR(stock.price)}</span>
            <span class="change ${changeClass}">${changeInfo.value} (${changeInfo.percent})</span>
          </div>
          <button class="btn" onclick="showStockDetail('${searchInput}')">View Details</button>
        </div>
      `;
    } else {
      resultDiv.innerHTML = '<p class="error">Stock not found. Try symbols like AAPL, GOOGL, MSFT, TCS, INFY</p>';
    }
  } catch (error) {
    resultDiv.innerHTML = '<p class="error">Error searching stock. Please try again.</p>';
  }
}

async function showStockDetail(symbol) {
  const detailDiv = document.getElementById('stock-detail');
  detailDiv.style.display = 'block';
  
  document.getElementById('detail-symbol').textContent = symbol;
  document.getElementById('detail-price').textContent = 'Loading...';
  
  try {
    const response = await fetch(`http://localhost:5000/api/stock/${symbol}`);
    const stock = await response.json();
    
    if (stock.price) {
      document.getElementById('detail-symbol').textContent = stock.symbol;
      document.getElementById('detail-name').textContent = stock.name || '';
      
      const changeClass = stock.change >= 0 ? 'positive' : 'negative';
      const changeInfo = formatChange(stock.change, stock.changePercent);
      
      document.getElementById('detail-price').textContent = formatPriceINR(stock.price);
      
      const changeEl = document.getElementById('detail-change');
      changeEl.className = changeClass;
      changeEl.innerHTML = `${changeInfo.value} (${changeInfo.percent})`;
      
      document.getElementById('detail-open').textContent = stock.open ? formatPriceINR(stock.open) : 'N/A';
      document.getElementById('detail-high').textContent = stock.high ? formatPriceINR(stock.high) : 'N/A';
      document.getElementById('detail-low').textContent = stock.low ? formatPriceINR(stock.low) : 'N/A';
      document.getElementById('detail-volume').textContent = stock.volume ? stock.volume.toLocaleString() : 'N/A';
      
      // Scroll to detail
      detailDiv.scrollIntoView({ behavior: 'smooth' });
    } else {
      document.getElementById('detail-price').textContent = 'Stock not found';
    }
  } catch (error) {
    console.error('Error fetching stock detail:', error);
    document.getElementById('detail-price').textContent = 'Error loading data';
  }
}

function closeStockDetail() {
  document.getElementById('stock-detail').style.display = 'none';
}

/* ===== STOCK SUB-NAVIGATION FUNCTIONS ===== */
function showStockSection(sectionId) {
  // Hide all stock content sections
  const sections = document.querySelectorAll('.stock-content-section');
  sections.forEach(section => {
    section.style.display = 'none';
  });
  
  // Show the selected section
  const selectedSection = document.getElementById(sectionId);
  if (selectedSection) {
    selectedSection.style.display = 'block';
  }
  
  // Update tab active state
  const tabs = document.querySelectorAll('.stock-tab');
  tabs.forEach(tab => {
    tab.classList.remove('active');
    if (tab.getAttribute('data-section') === sectionId) {
      tab.classList.add('active');
    }
  });
  
  // Show/hide search based on section
  const searchSection = document.getElementById('stock-search-section');
  if (sectionId === 'market-overview' || sectionId === 'nifty-50' || sectionId === 'bank-nifty' || sectionId === 'midcap') {
    searchSection.style.display = 'block';
  } else {
    searchSection.style.display = 'none';
  }
  
  // Close dropdown if open
  const dropdown = document.getElementById('indian-stocks-dropdown');
  dropdown.style.display = 'none';
  
  // Fetch prices for the new section
  fetchStockPricesForSection(sectionId);
  
  // Scroll to top of stocks page
  const stocksPage = document.getElementById('stocksPage');
  stocksPage.scrollIntoView({ behavior: 'smooth' });
}

function toggleStockDropdown() {
  const dropdown = document.getElementById('indian-stocks-dropdown');
  if (dropdown.style.display === 'block') {
    dropdown.style.display = 'none';
  } else {
    dropdown.style.display = 'block';
  }
}

// Close dropdown when clicking outside
document.addEventListener('click', function(event) {
  const dropdown = document.getElementById('indian-stocks-dropdown');
  const dropdownButton = document.querySelector('.stock-dropdown');
  if (dropdown && !dropdownButton.contains(event.target)) {
    dropdown.style.display = 'none';
  }
});

function fetchStockPricesForSection(sectionId) {
  // Get all symbols for different sections
  const sectionSymbols = {
    'market-overview': ['TCS.NS', 'INFY.NS', 'RELIANCE.NS', 'HDFCBANK.NS', 'ITC.NS', 'SBIN.NS', 'WIPRO.NS', 'BAJFINANCE.NS'],
    'nifty-50': ['HINDUNILVR.NS', 'LT.NS', 'KOTAKBANK.NS', 'ICICIBANK.NS', 'MARUTI.NS', 'TITAN.NS', 'SUNPHARMA.NS', 'ADANIPORTS.NS'],
    'bank-nifty': ['HDFCBANK.NS', 'ICICIBANK.NS', 'SBIN.NS', 'KOTAKBANK.NS', 'AXISBANK.NS', 'INDUSINDBK.NS', 'BANKBARODA.NS', 'PNB.NS'],
    'midcap': ['LICHSGFIN.NS', 'GODREJPROP.NS', 'COLPAL.NS', 'SIEMENS.NS', 'BERGERPAINT.NS', 'HAVELLS.NS', 'DMART.NS', 'BPCL.NS']
  };
  
  const symbols = sectionSymbols[sectionId];
  if (!symbols) return;
  
  // Fetch prices for these symbols
  fetchStockPricesForSymbols(symbols);
}

async function fetchStockPricesForSymbols(symbols) {
  try {
    const response = await fetch(`http://localhost:5000/api/stocks?symbols=${symbols.join(',')}`);
    const stocks = await response.json();
    
    stocks.forEach(stock => {
      const priceEl = document.getElementById(`price-${stock.symbol}`);
      if (priceEl) {
        if (stock.error) {
          priceEl.innerHTML = '<span class="stock-error">Error</span>';
        } else {
          const changeClass = stock.change >= 0 ? 'positive' : 'negative';
          const changeInfo = formatChange(stock.change, stock.changePercent);
          priceEl.innerHTML = `
            <span class="stock-value">${formatPriceINR(stock.price)}</span>
            <span class="stock-change ${changeClass}">${changeInfo.value} (${changeInfo.percent})</span>
          `;
        }
      }
    });
  } catch (error) {
    console.error('Error fetching stock prices:', error);
    symbols.forEach(symbol => {
      const priceEl = document.getElementById(`price-${symbol}`);
      if (priceEl) {
        priceEl.innerHTML = '<span class="stock-error">Connection Error</span>';
      }
    });
  }
}
