# Yumzy – food delivery app (Flask + Anaconda + VS Code)

## Quick start (Anaconda Prompt / terminal inside this folder)
    conda env create -f environment.yml
    conda activate yumzy
    python app.py
Open http://127.0.0.1:5000

## Optional: real AI assistant
Copy `.env.example` to `.env`, fill LLM_API_KEY, LLM_BASE_URL, LLM_MODEL, restart.
Without these, the built-in offline assistant answers.

## Structure
app.py              Flask server + /api/chat
templates/index.html  Page shell
static/css/style.css  Styles (light/dark)
static/js/app.js      Restaurants data (array R), cart, assistant
environment.yml     Conda environment
.vscode/            Run/debug config (press F5)

