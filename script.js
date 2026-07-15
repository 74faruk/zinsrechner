const startInput = document.getElementById("startInput");
const monthlyInput = document.getElementById("monthlyInput");
const rateInput = document.getElementById("rateInput");
const yearsInput = document.getElementById("yearsInput");

const finalValue = document.getElementById("finalValue");
const contributedValue = document.getElementById("contributedValue");
const interestValue = document.getElementById("interestValue");
const chart = document.getElementById("chart");

function formatEuro(value) {
  return Math.round(value).toLocaleString("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
}

function simulate() {
  const start = Number(startInput.value) || 0;
  const monthly = Number(monthlyInput.value) || 0;
  const annualRate = Number(rateInput.value) || 0;
  const years = Math.max(Number(yearsInput.value) || 1, 1);

  const monthlyRate = annualRate / 100 / 12;
  let balance = start;
  let contributed = start;
  const yearlyData = [];

  for (let year = 1; year <= years; year++) {
    for (let month = 0; month < 12; month++) {
      balance = balance * (1 + monthlyRate) + monthly;
      contributed += monthly;
    }
    yearlyData.push({ year, balance, contributed, interest: balance - contributed });
  }

  return yearlyData;
}

function render() {
  const data = simulate();
  const last = data[data.length - 1];

  finalValue.textContent = formatEuro(last.balance);
  contributedValue.textContent = formatEuro(last.contributed);
  interestValue.textContent = formatEuro(last.interest);

  const maxBalance = last.balance || 1;
  chart.innerHTML = "";
  data.forEach((point) => {
    const heightPct = (point.balance / maxBalance) * 100;
    const contributedPct = (point.contributed / point.balance) * 100;

    const bar = document.createElement("div");
    bar.className = "year-bar";
    bar.style.height = `${heightPct}%`;
    bar.title = `Jahr ${point.year}: ${formatEuro(point.balance)}`;
    bar.innerHTML = `
      <div class="interest-part" style="height:${100 - contributedPct}%"></div>
      <div class="contributed-part" style="height:${contributedPct}%"></div>
    `;
    chart.appendChild(bar);
  });
}

[startInput, monthlyInput, rateInput, yearsInput].forEach((input) =>
  input.addEventListener("input", render)
);

render();
