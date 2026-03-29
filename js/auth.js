document.addEventListener('DOMContentLoaded', () => {
    // 1. Manage Navigation based on Auth State
    const currentUser = JSON.parse(localStorage.getItem('mockUser'));
    const authButtonsContainer = document.getElementById('auth-buttons');
    const dynamicNavLinks = document.getElementById('dynamic-nav-links');

    if (currentUser) {
        // User is logged in
        if (authButtonsContainer) {
            authButtonsContainer.innerHTML = `
                <span style="font-size: 0.875rem; color: var(--text-secondary); margin-right: 1rem; display: none;" id="user-email-display">${currentUser.email}</span>
                <button id="logout-btn" class="nav-link" style="background: none; border: none; cursor: pointer; display: flex; align-items: center; gap: 0.25rem;">
                    🚪 <span class="hidden sm-inline">Logout</span>
                </button>
            `;
            
            // Show email on larger screens
            if (window.innerWidth > 640) {
                document.getElementById('user-email-display').style.display = 'inline';
            }

            document.getElementById('logout-btn').addEventListener('click', () => {
                localStorage.removeItem('mockUser');
                window.location.href = 'index.html';
            });
        }

        if (dynamicNavLinks) {
            if (currentUser.role === 'user') {
                dynamicNavLinks.innerHTML = `<a href="dashboard.html" class="nav-link">Dashboard</a>`;
            } else if (currentUser.role === 'business') {
                dynamicNavLinks.innerHTML = `<a href="business.html" class="nav-link">Business Portal</a>`;
            } else if (currentUser.role === 'admin') {
                dynamicNavLinks.innerHTML = `<a href="admin.html" class="nav-link">Admin Panel</a>`;
            }
        }
    } else {
        // Not logged in: auth-buttons remain default (Login/Signup)
        if (dynamicNavLinks) {
            dynamicNavLinks.innerHTML = '';
        }
    }

    // 2. Handle Login Form Submit
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const errorMsg = document.getElementById('login-error');

            if (!email || !password) {
                errorMsg.textContent = 'Please fill in all fields.';
                errorMsg.classList.add('show');
                return;
            }

            // Determine role from email mock
            let role = 'user';
            if (email.includes('admin')) role = 'admin';
            if (email.includes('business')) role = 'business';

            const user = { email, role };
            localStorage.setItem('mockUser', JSON.stringify(user));
            
            // Redirect based on role
            if (role === 'admin') window.location.href = 'admin.html';
            else if (role === 'business') window.location.href = 'business.html';
            else window.location.href = 'dashboard.html';
        });
    }

    // 3. Handle Signup Form Submit
    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirm-password').value;
            const role = document.getElementById('selected-role').value;
            const errorMsg = document.getElementById('signup-error');

            if (password !== confirmPassword) {
                errorMsg.textContent = 'Passwords do not match.';
                errorMsg.classList.add('show');
                return;
            }

            const user = { email, role };
            localStorage.setItem('mockUser', JSON.stringify(user));

            if (role === 'business') {
                window.location.href = 'business.html';
            } else {
                window.location.href = 'dashboard.html';
            }
        });
    }

    // 4. Protect Routes
    const currentPath = window.location.pathname;
    if (currentPath.includes('dashboard.html') && (!currentUser || currentUser.role !== 'user')) {
        window.location.href = 'login.html';
    }
    if (currentPath.includes('business.html') && (!currentUser || currentUser.role !== 'business')) {
        window.location.href = 'login.html';
    }
    if (currentPath.includes('admin.html') && (!currentUser || currentUser.role !== 'admin')) {
        window.location.href = 'login.html';
    }
});
