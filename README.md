# 📚 Student Performance Predictor

A beginner ML project using **Python · Flask · NumPy · Chart.js**

---

## 🗂 Project Structure

```
student_predictor/
├── app.py                  ← Flask server + ML model
├── requirements.txt        ← Python packages
├── Procfile                ← For deployment (Render/Railway)
├── runtime.txt             ← Python version
├── templates/
│   └── index.html          ← Main webpage
└── static/
    ├── css/style.css       ← Styling
    └── js/main.js          ← Chart + prediction logic
```

---

## 🖥️ Run Locally (Step by Step)

### Step 1 — Install Python
Download from https://python.org/downloads  
✅ Check "Add Python to PATH" during install

### Step 2 — Open Terminal / Command Prompt
- **Windows**: Press `Win + R`, type `cmd`, press Enter
- **Mac**: Press `Cmd + Space`, type `Terminal`, press Enter

### Step 3 — Go to project folder
```bash
cd path/to/student_predictor
# Example Windows: cd C:\Users\YourName\Downloads\student_predictor
# Example Mac:     cd ~/Downloads/student_predictor
```

### Step 4 — Create a virtual environment
```bash
python -m venv venv
```

### Step 5 — Activate it
```bash
# Windows:
venv\Scripts\activate

# Mac/Linux:
source venv/bin/activate
```
You'll see `(venv)` appear in your terminal. That means it worked!

### Step 6 — Install packages
```bash
pip install -r requirements.txt
```

### Step 7 — Run the app
```bash
python app.py
```

### Step 8 — Open in browser
Go to: **http://127.0.0.1:5000**

🎉 Your app is running!

---

## 🚀 Deploy FREE on Render.com

### Step 1 — Push to GitHub
1. Create account at https://github.com
2. Create a new repository (name it `student-predictor`)
3. Upload all project files to it

### Step 2 — Deploy on Render
1. Create account at https://render.com
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub repository
4. Fill in:
   - **Name**: student-predictor
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `gunicorn app:app`
5. Click **"Create Web Service"**

Wait ~2 minutes → your app is LIVE with a public URL! 🌍

---

## 📝 Resume Bullet Points

- Built a supervised ML model (Linear Regression) from scratch using NumPy
- Developed REST API with Flask for real-time student performance predictions
- Visualized model accuracy (R², MAE, RMSE) and regression line with Chart.js
- Deployed full-stack web application on Render with CI/CD via GitHub

---

## 🧠 What the Model Does

- **Algorithm**: Linear Regression (y = mx + b)
- **Input**: Study hours per day (0–12)
- **Output**: Predicted marks (0–100%) + letter grade
- **Training data**: 25 student records
- **Metrics**: R² score, MAE, RMSE
