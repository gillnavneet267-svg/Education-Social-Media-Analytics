// Main application script for dynamic dashboard
let allData = []; // Store all loaded data

// Load the Excel file on page load
document.addEventListener('DOMContentLoaded', async () => {
    console.log('Loading data...');
    try {
        await loadExcelData();
        console.log('Data loaded successfully');
        updateDashboard(allData);
    } catch (error) {
        console.error('Error loading data:', error);
        // Show error message to user
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #ef476f;
            color: white;
            padding: 15px 20px;
            border-radius: 6px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
            z-index: 10000;
            animation: slideInRight 0.3s ease-out;
        `;
        notification.textContent = 'Error loading data. Make sure dataset exists!';
        document.body.appendChild(notification);
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }, 5000);
    }
});

// Load Excel file using fetch and SheetJS
async function loadExcelData() {
    try {
        // Try to load the Excel file
        const response = await fetch('dataset/education_distraction_dataset.xlsx');
        
        if (!response.ok) {
            throw new Error('Failed to fetch dataset');
        }
        
        const arrayBuffer = await response.arrayBuffer();
        const workbook = XLSX.read(arrayBuffer, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        allData = XLSX.utils.sheet_to_json(worksheet);
        
    } catch (error) {
        console.error('Error loading Excel file:', error);
        
        // If loading fails, generate test data for demo purposes
        console.log('Generating demo data...');
        allData = generateDemoData(5000);
    }
}

// Generate demo data if Excel file can't be loaded
function generateDemoData(numRecords) {
    const genders = ['Male', 'Female', 'Other'];
    const educationLevels = ['High School', 'Diploma', 'Undergraduate', 'Postgraduate'];
    const stressLevels = ['Low', 'Medium', 'High'];
    const performanceLevels = ['Excellent', 'Good', 'Average', 'Below Average'];
    const internetUsage = ['Low', 'Medium', 'High'];
    const devices = ['Mobile', 'Laptop', 'Tablet'];

    const data = [];
    for (let i = 0; i < numRecords; i++) {
        data.push({
            'Student_ID': `S${String(i + 1).padStart(6, '0')}`,
            'Age': Math.floor(Math.random() * 15) + 16,
            'Gender': genders[Math.floor(Math.random() * genders.length)],
            'Education_Level': educationLevels[Math.floor(Math.random() * educationLevels.length)],
            'Study_Hours': Math.round((Math.random() * 9 + 1) * 10) / 10,
            'Social_Media_Hours': Math.round(Math.random() * 80) / 10,
            'Sleep_Hours': Math.round((Math.random() * 6 + 4) * 10) / 10,
            'Attendance_Percent': Math.floor(Math.random() * 51) + 50,
            'Assignment_Completion_Percent': Math.floor(Math.random() * 61) + 40,
            'Screen_Time_Hours': Math.round((Math.random() * 11 + 1) * 10) / 10,
            'Exercise_Hours_Per_Week': Math.round(Math.random() * 100) / 10,
            'Stress_Level': stressLevels[Math.floor(Math.random() * stressLevels.length)],
            'GPA': Math.round((Math.random() * 2 + 2) * 100) / 100,
            'Internet_Usage': internetUsage[Math.floor(Math.random() * internetUsage.length)],
            'Device_Used': devices[Math.floor(Math.random() * devices.length)],
            'Main_Social_Platform': ['Instagram', 'YouTube', 'Facebook', 'WhatsApp', 'TikTok', 'Snapchat'][Math.floor(Math.random() * 6)],
            'Social_Media_Distraction_Score': Math.round(Math.random() * 1000) / 10,
            'Focus_Level': Math.round(Math.random() * 1000) / 10,
            'Academic_Performance': performanceLevels[Math.floor(Math.random() * performanceLevels.length)]
        });
    }
    return data;
}

// Apply filters to data
function applyFiltersToData(data) {
    const education = document.getElementById('education-filter').value;
    const gender = document.getElementById('gender-filter').value;
    const stress = document.getElementById('stress-filter').value;
    const performance = document.getElementById('performance-filter').value;
    const internet = document.getElementById('internet-filter').value;
    const device = document.getElementById('device-filter').value;

    return data.filter(student => {
        if (education && student['Education_Level'] !== education) return false;
        if (gender && student['Gender'] !== gender) return false;
        if (stress && student['Stress_Level'] !== stress) return false;
        if (performance && student['Academic_Performance'] !== performance) return false;
        if (internet && student['Internet_Usage'] !== internet) return false;
        if (device && student['Device_Used'] !== device) return false;
        return true;
    });
}

// Update the dashboard with filtered data
function updateDashboard(data) {
    updateOverviewCards(data);
    updateStatisticsTable(data);
    updateTopStudentsTable(data);
}

// Update overview cards
function updateOverviewCards(data) {
    const totalStudents = data.length;
    const avgSleep = data.length > 0 ? (data.reduce((sum, s) => sum + s['Sleep_Hours'], 0) / data.length).toFixed(1) : 0;
    const avgStudy = data.length > 0 ? (data.reduce((sum, s) => sum + s['Study_Hours'], 0) / data.length).toFixed(1) : 0;
    const avgGPA = data.length > 0 ? (data.reduce((sum, s) => sum + s['GPA'], 0) / data.length).toFixed(2) : 0;
    const avgSocial = data.length > 0 ? (data.reduce((sum, s) => sum + s['Social_Media_Hours'], 0) / data.length).toFixed(1) : 0;
    const avgAttendance = data.length > 0 ? (data.reduce((sum, s) => sum + s['Attendance_Percent'], 0) / data.length).toFixed(1) : 0;

    document.getElementById('total-students').textContent = totalStudents;
    document.getElementById('avg-sleep').textContent = avgSleep;
    document.getElementById('avg-study').textContent = avgStudy;
    document.getElementById('avg-gpa').textContent = avgGPA;
    document.getElementById('avg-social').textContent = avgSocial;
    document.getElementById('avg-attendance').textContent = avgAttendance + '%';
}

// Calculate statistics for a column
function calculateStats(data, column) {
    const values = data.map(d => d[column]).filter(v => typeof v === 'number');
    if (values.length === 0) return { min: 0, max: 0, avg: 0, median: 0 };
    
    const sorted = [...values].sort((a, b) => a - b);
    const min = sorted[0];
    const max = sorted[sorted.length - 1];
    const avg = values.reduce((a, b) => a + b, 0) / values.length;
    const median = sorted.length % 2 === 0 
        ? (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2 
        : sorted[Math.floor(sorted.length / 2)];
        
    return { min, max, avg, median };
}

// Update statistics table
function updateStatisticsTable(data) {
    const tbody = document.getElementById('statistics-tbody');
    tbody.innerHTML = '';
    
    const metrics = [
        { name: 'Age', column: 'Age', decimals: 0 },
        { name: 'Study Hours', column: 'Study_Hours', decimals: 1 },
        { name: 'Social Media Hours', column: 'Social_Media_Hours', decimals: 1 },
        { name: 'Sleep Hours', column: 'Sleep_Hours', decimals: 1 },
        { name: 'Attendance %', column: 'Attendance_Percent', decimals: 0 },
        { name: 'GPA', column: 'GPA', decimals: 2 },
        { name: 'Distraction Score', column: 'Social_Media_Distraction_Score', decimals: 1 },
        { name: 'Focus Level', column: 'Focus_Level', decimals: 1 }
    ];
    
    metrics.forEach(metric => {
        const stats = calculateStats(data, metric.column);
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${metric.name}</strong></td>
            <td>${stats.min.toFixed(metric.decimals)}</td>
            <td>${stats.max.toFixed(metric.decimals)}</td>
            <td>${stats.avg.toFixed(metric.decimals)}</td>
            <td>${stats.median.toFixed(metric.decimals)}</td>
        `;
        tbody.appendChild(row);
    });
}

// Update top 20 students table
function updateTopStudentsTable(data) {
    const tbody = document.getElementById('top-students-tbody');
    tbody.innerHTML = '';
    
    // Sort by GPA descending and take top 20
    const sorted = [...data].sort((a, b) => b['GPA'] - a['GPA']).slice(0, 20);
    
    sorted.forEach((student, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>#${index + 1}</strong></td>
            <td>${student['Student_ID']}</td>
            <td>${student['Age']}</td>
            <td>${student['Gender']}</td>
            <td>${student['Education_Level']}</td>
            <td><strong>${student['GPA'].toFixed(2)}</strong></td>
            <td>${student['Study_Hours'].toFixed(1)}</td>
            <td>${student['Attendance_Percent']}%</td>
            <td>${student['Academic_Performance']}</td>
        `;
        tbody.appendChild(row);
    });
}

// Override the applyFilters function from script_enhanced.js
const originalApplyFilters = window.applyFilters;
window.applyFilters = function() {
    // Call original function to show notification
    if (originalApplyFilters) originalApplyFilters();
    
    // Apply actual filtering to data
    const filteredData = applyFiltersToData(allData);
    updateDashboard(filteredData);
};

// Override the resetFilters function
const originalResetFilters = window.resetFilters;
window.resetFilters = function() {
    // Call original function
    if (originalResetFilters) originalResetFilters();
    
    // Reset to all data
    updateDashboard(allData);
};
