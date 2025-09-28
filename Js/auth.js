// Authentication functionality
class AuthManager {
    constructor() {
        this.isSignedIn = localStorage.getItem('isSignedIn') === 'true';
        this.userName = localStorage.getItem('userName') || '';
        this.init();
    }

    init() {
        console.log('AuthManager initialized. Signed in:', this.isSignedIn, 'User:', this.userName);
        this.updateSignInButton();
        this.bindEvents();
    }

    bindEvents() {
        // Bind sign-in button events
        const signInButtons = document.querySelectorAll('.btn-sign[data-open-auth]');
        signInButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                if (this.isSignedIn) {
                    e.preventDefault();
                    e.stopPropagation();
                    this.signOut();
                }
                // If not signed in, let the existing modal system handle it
            });
        });

        // Bind modal events
        this.bindModalEvents();
    }

    bindModalEvents() {
        // Handle login button in the modal
        const loginBtn = document.querySelector('#login-form .auth-btn');
        if (loginBtn) {
            loginBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.handleSignIn();
            });
        }

        // Handle signup button in the modal
        const signupBtn = document.querySelector('#signup-form .auth-btn');
        if (signupBtn) {
            signupBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.handleSignIn();
            });
        }
    }


    handleSignIn() {
        // Dummy sign-in - always succeeds
        const emailInput = document.querySelector('#login-form input[type="email"]');
        const passwordInput = document.querySelector('#login-form input[type="password"]');
        
        const email = emailInput?.value || 'gaurav@example.com';
        const password = passwordInput?.value || 'password123';
        
        // Simulate successful sign-in
        this.isSignedIn = true;
        this.userName = 'Gaurav';
        
        // Save to localStorage
        localStorage.setItem('isSignedIn', 'true');
        localStorage.setItem('userName', this.userName);
        
        // Update UI
        this.updateSignInButton();
        
        // Close the existing modal using the existing modal system
        const modal = document.querySelector('.modal-overlay');
        if (modal) {
            modal.classList.remove('show');
        }
        
        // Show success message
        this.showNotification('Successfully signed in as ' + this.userName);
    }

    signOut() {
        this.isSignedIn = false;
        this.userName = '';
        
        // Clear localStorage
        localStorage.removeItem('isSignedIn');
        localStorage.removeItem('userName');
        
        // Update UI
        this.updateSignInButton();
        
        // Show success message
        this.showNotification('Successfully signed out');
    }

    updateSignInButton() {
        const signInButtons = document.querySelectorAll('.btn-sign');
        console.log('Found', signInButtons.length, 'sign-in buttons');
        signInButtons.forEach(button => {
            if (this.isSignedIn) {
                button.innerHTML = `
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                        <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                    ${this.userName}
                `;
                button.setAttribute('title', 'Click to sign out');
                console.log('Updated button to show:', this.userName);
            } else {
                button.innerHTML = `
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                        <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                    Sign In
                `;
                button.setAttribute('title', 'Click to sign in');
                console.log('Updated button to show: Sign In');
            }
        });
    }

    showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'auth-notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #4CAF50;
            color: white;
            padding: 12px 20px;
            border-radius: 6px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 10000;
            font-size: 14px;
            font-weight: 500;
            opacity: 0;
            transform: translateX(100%);
            transition: all 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.opacity = '1';
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Add a small delay to ensure all other scripts are loaded
    setTimeout(() => {
        new AuthManager();
    }, 100);
});
