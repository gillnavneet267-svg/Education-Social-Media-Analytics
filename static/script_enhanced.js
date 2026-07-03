// Enhanced Filter Functionality

// Show filter panel
function showFilters() {
    const filterPanel = document.getElementById('filter-panel');
    filterPanel.classList.add('active');
    filterPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Close filter panel
function closeFilters() {
    const filterPanel = document.getElementById('filter-panel');
    filterPanel.classList.remove('active');
}

// Show all graphs view
function showAllGraphs() {
    // Hide all sections
    document.querySelectorAll('.dashboard-section').forEach(section => {
        section.style.display = 'none';
    });
    
    // Show all-graphs section
    const allGraphsSection = document.getElementById('all-graphs');
    allGraphsSection.style.display = 'block';
    allGraphsSection.classList.add('active');
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Show categorized view
function showCategorized() {
    // Show all sections
    document.querySelectorAll('.dashboard-section').forEach(section => {
        section.style.display = 'block';
        section.classList.remove('active');
    });
    
    // Hide all-graphs section
    document.getElementById('all-graphs').style.display = 'none';
    document.getElementById('all-graphs').classList.remove('active');
    
    // Close filter panel
    closeFilters();
}

// Apply filters (simulated - actual filtering would need data)
function applyFilters() {
    const education = document.getElementById('education-filter').value;
    const gender = document.getElementById('gender-filter').value;
    const stress = document.getElementById('stress-filter').value;
    const performance = document.getElementById('performance-filter').value;
    const internet = document.getElementById('internet-filter').value;
    const device = document.getElementById('device-filter').value;

    const filters = [];
    if (education) filters.push(`Education: ${education}`);
    if (gender) filters.push(`Gender: ${gender}`);
    if (stress) filters.push(`Stress: ${stress}`);
    if (performance) filters.push(`Performance: ${performance}`);
    if (internet) filters.push(`Internet: ${internet}`);
    if (device) filters.push(`Device: ${device}`);

    const filterStatus = document.getElementById('filter-status');
    if (filters.length === 0) {
        filterStatus.innerHTML = '✓ No filters applied - Showing all data (5000 records)';
    } else {
        filterStatus.innerHTML = `✓ Filters applied: ${filters.join(' | ')} - Simulated data display`;
    }

    // Show notification
    showNotification(`Filters applied: ${filters.length > 0 ? filters.join(', ') : 'None'}`);
}

// Reset all filters
function resetFilters() {
    document.getElementById('education-filter').value = '';
    document.getElementById('gender-filter').value = '';
    document.getElementById('stress-filter').value = '';
    document.getElementById('performance-filter').value = '';
    document.getElementById('internet-filter').value = '';
    document.getElementById('device-filter').value = '';

    document.getElementById('filter-status').innerHTML = '✓ All filters reset - Showing all data (5000 records)';
    showNotification('All filters have been reset');
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 15px 20px;
        border-radius: 6px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && !href.includes('javascript')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                // Show categorized view
                showCategorized();
                
                setTimeout(() => {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }, 100);
            }
        }
    });
});

// Add animation to chart cards on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideIn 0.5s ease-out forwards';
        }
    });
}, observerOptions);

document.querySelectorAll('.chart-card').forEach(card => {
    observer.observe(card);
});

// Highlight active navigation link
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('.dashboard-section');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// Add loading animation for images
document.querySelectorAll('.chart-image').forEach(img => {
    img.addEventListener('load', function() {
        this.style.opacity = '1';
    });
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.3s ease';
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeFilters();
    }
    // Alt + F for filters
    if (e.altKey && e.key === 'f') {
        e.preventDefault();
        const filterPanel = document.getElementById('filter-panel');
        if (filterPanel.classList.contains('active')) {
            closeFilters();
        } else {
            showFilters();
        }
    }
});

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(300px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(300px);
        }
    }

    .chart-card {
        transition: all 0.3s ease;
    }

    .chart-card:hover {
        transform: translateY(-10px);
    }
`;
document.head.appendChild(style);

// Log dashboard ready
console.log('✓ Education Analytics Dashboard loaded with filter functionality!');
console.log('💡 Press Alt+F to toggle filters');
console.log('📊 Click "All Graphs" to view all 15 visualizations at once');
