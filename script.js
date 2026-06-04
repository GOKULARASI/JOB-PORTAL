// Initialize Data in Local Storage
const initData = () => {
    if (!localStorage.getItem('users')) {
        const adminUser = {
            id: 'admin-1',
            name: 'System Admin',
            email: 'admin@jobportal.com',
            password: 'password123',
            role: 'admin'
        };
        localStorage.setItem('users', JSON.stringify([adminUser]));
    }

    if (!localStorage.getItem('jobs')) {
        const sampleJobs = [
            {
                id: 'job-1',
                title: 'Frontend Developer',
                company: 'TechCorp',
                location: 'Remote',
                type: 'Full-time',
                category: 'Engineering',
                description: 'We are looking for a skilled Frontend Developer proficient in HTML, CSS, and JS.',
                recruiterId: 'recruiter-1',
                createdAt: new Date().toISOString()
            },
            {
                id: 'job-2',
                title: 'UX Designer',
                company: 'DesignPro',
                location: 'New York, NY',
                type: 'Contract',
                category: 'Design',
                description: 'Join our team to create stunning user experiences.',
                recruiterId: 'recruiter-1',
                createdAt: new Date().toISOString()
            }
        ];
        localStorage.setItem('jobs', JSON.stringify(sampleJobs));
    }

    if (!localStorage.getItem('applications')) {
        localStorage.setItem('applications', JSON.stringify([]));
    }
};

// Theme Management
const initTheme = () => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    const themeBtn = document.getElementById('themeToggle');
    if (themeBtn) {
        themeBtn.textContent = savedTheme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode';
        themeBtn.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            themeBtn.textContent = newTheme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode';
        });
    }
};

// Authentication Checks
const getCurrentUser = () => {
    const userStr = localStorage.getItem('currentUser');
    return userStr ? JSON.parse(userStr) : null;
};

const checkAuth = (requiredRole = null) => {
    const user = getCurrentUser();
    if (!user) {
        window.location.href = 'index.html';
        return;
    }
    if (requiredRole && user.role !== requiredRole) {
        // Redirect based on actual role
        if (user.role === 'seeker') window.location.href = 'jobs.html';
        else if (user.role === 'recruiter') window.location.href = 'recruiter.html';
        else if (user.role === 'admin') window.location.href = 'admin.html';
    }

    // Populate user info in UI
    const userNameEl = document.getElementById('userNameDisplay');
    if (userNameEl) {
        userNameEl.textContent = user.name;
    }
};

const logout = () => {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
};

// Common Setup for Dashboard Pages
const setupDashboard = () => {
    initTheme();
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            logout();
        });
    }
};

// Toggle Password Visibility
const togglePasswordVisibility = (inputId, iconId) => {
    const input = document.getElementById(inputId);
    const icon = document.getElementById(iconId);
    if (input && icon) {
        if (input.type === 'password') {
            input.type = 'text';
            icon.textContent = '🙈';
        } else {
            input.type = 'password';
            icon.textContent = '👁️';
        }
    }
};

// Run initialization
initData();
