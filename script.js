// Get DOM elements
const form = document.getElementById('registrationForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const jsonOutput = document.getElementById('jsonOutput');
const copyBtn = document.getElementById('copyBtn');

// Store the last valid data
let lastValidData = null;

/**
 * Validate name (minimum 3 characters, only letters and spaces)
 * @param {string} name - The name to validate
 * @returns {object} - { isValid: boolean, message: string }
 */
function validateName(name) {
    const trimmedName = name.trim();
    
    if (trimmedName.length === 0) {
        return { isValid: false, message: 'Name is required' };
    }
    
    if (trimmedName.length < 3) {
        return { isValid: false, message: 'Name must be at least 3 characters long' };
    }
    
    if (!/^[a-zA-Z\s]+$/.test(trimmedName)) {
        return { isValid: false, message: 'Name can only contain letters and spaces' };
    }
    
    return { isValid: true, message: '' };
}

/**
 * Validate email address
 * @param {string} email - The email to validate
 * @returns {object} - { isValid: boolean, message: string }
 */
function validateEmail(email) {
    const trimmedEmail = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (trimmedEmail.length === 0) {
        return { isValid: false, message: 'Email is required' };
    }
    
    if (!emailRegex.test(trimmedEmail)) {
        return { isValid: false, message: 'Please enter a valid email address' };
    }
    
    return { isValid: true, message: '' };
}

/**
 * Validate phone number (10 digits)
 * @param {string} phone - The phone number to validate
 * @returns {object} - { isValid: boolean, message: string }
 */
function validatePhone(phone) {
    const trimmedPhone = phone.trim().replace(/\D/g, '');
    
    if (phone.trim().length === 0) {
        return { isValid: false, message: 'Phone number is required' };
    }
    
    if (trimmedPhone.length !== 10) {
        return { isValid: false, message: 'Phone number must be exactly 10 digits' };
    }
    
    if (!/^\d{10}$/.test(trimmedPhone)) {
        return { isValid: false, message: 'Phone number must contain only numbers' };
    }
    
    return { isValid: true, message: '' };
}

/**
 * Display validation error for an input field
 * @param {HTMLElement} inputElement - The input element
 * @param {string} errorId - The error message element ID
 * @param {string} message - The error message
 */
function showError(inputElement, errorId, message) {
    inputElement.classList.remove('success');
    inputElement.classList.add('error');
    document.getElementById(errorId).textContent = message;
}

/**
 * Clear error for an input field
 * @param {HTMLElement} inputElement - The input element
 * @param {string} errorId - The error message element ID
 */
function clearError(inputElement, errorId) {
    inputElement.classList.remove('error');
    inputElement.classList.add('success');
    document.getElementById(errorId).textContent = '';
}

/**
 * Real-time validation on input change
 */
nameInput.addEventListener('blur', () => {
    const validation = validateName(nameInput.value);
    if (!validation.isValid) {
        showError(nameInput, 'nameError', validation.message);
    } else {
        clearError(nameInput, 'nameError');
    }
});

emailInput.addEventListener('blur', () => {
    const validation = validateEmail(emailInput.value);
    if (!validation.isValid) {
        showError(emailInput, 'emailError', validation.message);
    } else {
        clearError(emailInput, 'emailError');
    }
});

phoneInput.addEventListener('blur', () => {
    const validation = validatePhone(phoneInput.value);
    if (!validation.isValid) {
        showError(phoneInput, 'phoneError', validation.message);
    } else {
        clearError(phoneInput, 'phoneError');
    }
});

/**
 * Convert form data to JSON
 * @returns {object} - The form data as a JSON object
 */
function getFormDataAsJSON() {
    const formData = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        phone: phoneInput.value.trim().replace(/\D/g, ''),
        timestamp: new Date().toISOString()
    };
    return formData;
}

/**
 * Display JSON output on screen
 * @param {object} data - The data to display as JSON
 */
function displayJSONOutput(data) {
    const jsonString = JSON.stringify(data, null, 2);
    jsonOutput.innerHTML = `<pre>${jsonString}</pre>`;
    copyBtn.style.display = 'block';
    lastValidData = data;
}

/**
 * Copy JSON to clipboard
 */
copyBtn.addEventListener('click', () => {
    if (lastValidData) {
        const jsonString = JSON.stringify(lastValidData, null, 2);
        navigator.clipboard.writeText(jsonString).then(() => {
            const originalText = copyBtn.textContent;
            copyBtn.textContent = 'Copied!';
            setTimeout(() => {
                copyBtn.textContent = originalText;
            }, 2000);
        }).catch(() => {
            alert('Failed to copy to clipboard');
        });
    }
});

/**
 * Handle form submission
 */
form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Clear previous errors
    document.getElementById('nameError').textContent = '';
    document.getElementById('emailError').textContent = '';
    document.getElementById('phoneError').textContent = '';
    
    // Validate all fields
    const nameValidation = validateName(nameInput.value);
    const emailValidation = validateEmail(emailInput.value);
    const phoneValidation = validatePhone(phoneInput.value);
    
    let isFormValid = true;
    
    if (!nameValidation.isValid) {
        showError(nameInput, 'nameError', nameValidation.message);
        isFormValid = false;
    } else {
        clearError(nameInput, 'nameError');
    }
    
    if (!emailValidation.isValid) {
        showError(emailInput, 'emailError', emailValidation.message);
        isFormValid = false;
    } else {
        clearError(emailInput, 'emailError');
    }
    
    if (!phoneValidation.isValid) {
        showError(phoneInput, 'phoneError', phoneValidation.message);
        isFormValid = false;
    } else {
        clearError(phoneInput, 'phoneError');
    }
    
    // If all validations pass, convert to JSON and display
    if (isFormValid) {
        const jsonData = getFormDataAsJSON();
        displayJSONOutput(jsonData);
    }
});

/**
 * Clear all errors when user starts typing
 */
nameInput.addEventListener('input', () => {
    if (nameInput.classList.contains('error')) {
        document.getElementById('nameError').textContent = '';
    }
});

emailInput.addEventListener('input', () => {
    if (emailInput.classList.contains('error')) {
        document.getElementById('emailError').textContent = '';
    }
});

phoneInput.addEventListener('input', () => {
    if (phoneInput.classList.contains('error')) {
        document.getElementById('phoneError').textContent = '';
    }
});
