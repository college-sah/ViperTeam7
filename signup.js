// Toggle Password Visibility
function togglePasswordVisibility(inputId, buttonId) {
    const input = document.getElementById(inputId);
    const button = document.getElementById(buttonId);
    const icon = button.querySelector('.eye-icon');

    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    }
}

// Attach toggle listeners
document.getElementById('toggleSignupPassword').addEventListener('click', function() {
    togglePasswordVisibility('signupPassword', 'toggleSignupPassword');
});

document.getElementById('toggleConfirmPassword').addEventListener('click', function() {
    togglePasswordVisibility('confirmPassword', 'toggleConfirmPassword');
});

// Password Strength Indicator
document.getElementById('signupPassword').addEventListener('input', function() {
    const password = this.value;
    const strengthDiv = document.getElementById('passwordStrength');
    let strength = 0;
    let message = '';

    if (password.length >= 6) strength++;
    if (password.length >= 10) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;

    switch(strength) {
        case 0:
        case 1:
            message = '<span class="strength-weak">Weak - Add more characters</span>';
            break;
        case 2:
        case 3:
            message = '<span class="strength-medium">Medium - Add numbers/symbols</span>';
            break;
        case 4:
        case 5:
            message = '<span class="strength-strong">Strong - Great password!</span>';
            break;
    }

    strengthDiv.innerHTML = message;
});

// Form Validation
document.getElementById('signupForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const terms = document.getElementById('terms').checked;
    const userType = document.getElementById('userType').value;
    
    let isValid = true;

    // First Name
    if (firstName.length < 2) {
        document.getElementById('firstNameError').textContent = 'First name must be at least 2 characters';
        isValid = false;
    } else {
        document.getElementById('firstNameError').textContent = '';
    }

    // Last Name
    if (lastName.length < 2) {
        document.getElementById('lastNameError').textContent = 'Last name must be at least 2 characters';
        isValid = false;
    } else {
        document.getElementById('lastNameError').textContent = '';
    }

    // Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        document.getElementById('emailError').textContent = 'Please enter a valid email address';
        isValid = false;
    } else {
        document.getElementById('emailError').textContent = '';
    }

    // Phone (basic check)
    if (phone && !/^\+?[0-9]{10,15}$/.test(phone.replace(/[\s-]/g, ''))) {
        document.getElementById('phoneError').textContent = 'Please enter a valid phone number';
        isValid = false;
    } else {
        document.getElementById('phoneError').textContent = '';
    }

    // Password length
    if (password.length < 6) {
        document.getElementById('passwordError').textContent = 'Password must be at least 6 characters';
        isValid = false;
    } else if (password.length > 50) {
        document.getElementById('passwordError').textContent = 'Password must be less than 50 characters';
        isValid = false;
    } else {
        document.getElementById('passwordError').textContent = '';
    }

    // Confirm Password
    if (password !== confirmPassword) {
        document.getElementById('confirmPasswordError').textContent = 'Passwords do not match';
        isValid = false;
    } else {
        document.getElementById('confirmPasswordError').textContent = '';
    }

    // User Type
    if (!userType) {
        alert('Please select your role');
        isValid = false;
    }

    // Terms
    if (!terms) {
        alert('Please accept the Terms & Conditions');
        isValid = false;
    }

    if (isValid) {
        alert('Account created successfully! Redirecting to login...');
        window.location.href = 'login.html';
        // In real app → send data to backend here (fetch/AJAX)
    }
});

// Clear error messages on input
const inputs = document.querySelectorAll('#signupForm input, #signupForm select');
inputs.forEach(input => {
    input.addEventListener('input', function() {
        const errorElement = 
            document.getElementById(this.id + 'Error') || 
            this.closest('.form-group')?.querySelector('.error-message');
        
        if (errorElement) {
            errorElement.textContent = '';
        }
    });
});