from flask import Flask, request, jsonify, render_template
import numpy as np
import json

app = Flask(__name__)

# ── Dataset: (study_hours, marks) ──────────────────────────────────────────
DATA = [
    (1.0, 21), (1.5, 28), (2.0, 30), (2.5, 35), (2.5, 33),
    (3.0, 40), (3.5, 44), (3.5, 41), (4.0, 47), (4.5, 50),
    (4.5, 53), (5.0, 55), (5.0, 58), (5.5, 60), (5.5, 56),
    (6.0, 62), (6.0, 65), (6.5, 68), (7.0, 70), (7.0, 73),
    (7.5, 75), (8.0, 78), (8.5, 80), (9.0, 85), (10.0, 92),
]

# ── Train linear regression (y = slope*x + intercept) ─────────────────────
xs = np.array([d[0] for d in DATA])
ys = np.array([d[1] for d in DATA])

slope, intercept = np.polyfit(xs, ys, 1)

# ── Model evaluation metrics ───────────────────────────────────────────────
y_pred_train = slope * xs + intercept
ss_res = np.sum((ys - y_pred_train) ** 2)
ss_tot = np.sum((ys - np.mean(ys)) ** 2)
r2     = round(float(1 - ss_res / ss_tot), 3)
mae    = round(float(np.mean(np.abs(ys - y_pred_train))), 2)
rmse   = round(float(np.sqrt(np.mean((ys - y_pred_train) ** 2))), 2)


# ── Routes ─────────────────────────────────────────────────────────────────
@app.route("/")
def home():
    model_info = {
        "r2":        r2,
        "mae":       mae,
        "rmse":      rmse,
        "slope":     round(float(slope), 4),
        "intercept": round(float(intercept), 4),
        "n_samples": len(DATA),
        "data_points": [{"x": d[0], "y": d[1]} for d in DATA],
    }
    return render_template("index.html", model_info=json.dumps(model_info))


@app.route("/predict", methods=["POST"])
def predict():
    try:
        hours  = float(request.json["hours"])
        marks  = float(slope * hours + intercept)
        marks  = round(max(0, min(100, marks)), 1)

        if marks >= 90:  grade = "A+"
        elif marks >= 80: grade = "A"
        elif marks >= 70: grade = "B"
        elif marks >= 60: grade = "C"
        elif marks >= 50: grade = "D"
        else:             grade = "F"

        return jsonify({
            "marks": marks,
            "grade": grade,
            "hours": hours,
            "equation": f"Marks = {slope:.2f} × {hours} + {intercept:.2f}",
        })
    except (KeyError, ValueError, TypeError) as e:
        return jsonify({"error": str(e)}), 400


if __name__ == "__main__":
    print(f"\n✅ Model trained!  R² = {r2}  |  MAE = {mae}  |  RMSE = {rmse}")
    print(f"   Equation: Marks = {slope:.4f} × hours + {intercept:.4f}\n")
    app.run(debug=True)
