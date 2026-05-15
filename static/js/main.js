/* main.js – Student Performance Predictor */

// ── Populate stat cards from server-injected MODEL object ─────────────────
document.getElementById('stat-r2').textContent   = MODEL.r2;
document.getElementById('stat-mae').textContent  = MODEL.mae;
document.getElementById('stat-rmse').textContent = MODEL.rmse;
document.getElementById('stat-n').textContent    = MODEL.n_samples;

// ── Build Chart.js regression chart ──────────────────────────────────────
const lineXs = [0, 12];
const lineYs = lineXs.map(x => MODEL.slope * x + MODEL.intercept);

const ctx = document.getElementById('regChart').getContext('2d');
const chart = new Chart(ctx, {
  type: 'scatter',
  data: {
    datasets: [
      {
        label: 'Training data',
        data: MODEL.data_points,
        backgroundColor: '#378ADD',
        pointRadius: 5,
        pointHoverRadius: 7,
      },
      {
        label: 'Your prediction',
        data: [],
        backgroundColor: '#E24B4A',
        pointRadius: 10,
        pointHoverRadius: 12,
        pointStyle: 'star',
      },
      {
        label: 'Regression line',
        type: 'line',
        data: lineXs.map((x, i) => ({ x, y: lineYs[i] })),
        borderColor: '#185FA5',
        borderWidth: 2.5,
        pointRadius: 0,
        fill: false,
        tension: 0,
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: ctx =>
            `${ctx.dataset.label}: (${ctx.parsed.x.toFixed(1)} hrs, ${Math.round(ctx.parsed.y)}%)`,
        },
      },
    },
    scales: {
      x: {
        title: { display: true, text: 'Study Hours / Day', color: '#888780' },
        min: 0, max: 12,
        ticks: { color: '#888780' },
        grid:  { color: 'rgba(136,135,128,0.15)' },
      },
      y: {
        title: { display: true, text: 'Marks (%)', color: '#888780' },
        min: 0, max: 105,
        ticks: { color: '#888780' },
        grid:  { color: 'rgba(136,135,128,0.15)' },
      },
    },
  },
});

// ── Grade helper ──────────────────────────────────────────────────────────
function gradeClass(grade) {
  if (grade === 'A+' || grade === 'A') return 'grade-A';
  if (grade === 'B') return 'grade-B';
  if (grade === 'C' || grade === 'D') return 'grade-C';
  return 'grade-F';
}

// ── Handle slider input ──────────────────────────────────────────────────
const slider = document.getElementById('hours-input');

async function onSliderChange() {
  const hours = parseFloat(slider.value);
  document.getElementById('hours-display').textContent = hours.toFixed(1);

  try {
    const res  = await fetch('/predict', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ hours }),
    });
    const data = await res.json();

    document.getElementById('marks-display').textContent = Math.round(data.marks);

    const badge = document.getElementById('grade-badge');
    badge.textContent = 'Grade ' + data.grade;
    badge.className   = 'grade-badge ' + gradeClass(data.grade);

    document.getElementById('equation-box').textContent =
      `Predicted: Marks = ${MODEL.slope.toFixed(2)} × ${hours.toFixed(1)} + ${MODEL.intercept.toFixed(2)} = ${data.marks}%`;

    // Update prediction point on chart
    chart.data.datasets[1].data = [{ x: hours, y: data.marks }];
    chart.update('none');

  } catch (err) {
    console.error('Prediction error:', err);
  }
}

slider.addEventListener('input', onSliderChange);
onSliderChange(); // run once on page load
