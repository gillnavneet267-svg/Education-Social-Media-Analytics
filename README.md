# Education & Social Media Analytics Dashboard

A dashboard for analyzing student performance and social media distraction metrics!

## Features
- Overview cards showing key stats (total students, average sleep, study, GPA, social media hours, attendance)
- Interactive filters (education level, gender, stress level, performance, internet usage, device)
- Statistics table (min, max, average, median for key metrics)
- Top 20 students (sorted by GPA)
- Visualizations (charts) of all metrics
- Dynamic data loading from Excel file
- Falls back to demo data if Excel isn't available

## Getting Started

### Prerequisites
- Python 3.x (for data generation and graph generation)
- Browser (Chrome, Firefox, Edge, etc.) to view the dashboard

### Setup
1. Install Python dependencies (optional, if you want to regenerate data/graphs):
   ```bash
   pip install pandas numpy matplotlib seaborn openpyxl
   ```
2. Generate dataset (optional, if you don't have one already):
   ```bash
   python genrate_education_data.py
   ```
3. Generate graphs (optional):
   ```bash
   python run_education_dashboard.py
   ```
4. Serve the dashboard:
   - Use Python's built-in server:
     ```bash
     python -m http.server 8000
     ```
   - Then open http://localhost:8000/index.html in your browser!

## Project Structure
```
Dashbord/
├── dataset/                  # Dataset directory (Excel file)
├── static/
│   ├── images/               # Generated charts
│   ├── filter-styles.css
│   ├── script_enhanced.js    # Enhanced filter functionality
│   ├── script.js
│   ├── app.js                # Dynamic data & filter handling
│   └── style.css
├── genrate_education_data.py # Generate demo dataset
├── run_education_dashboard.py # Generate charts from dataset
├── index.html                # Main dashboard page
└── README.md
```
