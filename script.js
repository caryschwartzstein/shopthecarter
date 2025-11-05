// Google Apps Script Web App URL - Replace this with your deployed script URL
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbw2IXWT4hcdOV_j_T8AhauZFPEV2kS0Z5KhxcMIBjx9ZV1ASNnizIHoPOihsOMSzL1T/exec';

// Get form elements
const form = document.getElementById('newsletter-form');
const emailInput = document.getElementById('email');
const submitBtn = form.querySelector('.submit-btn');
const messageDiv = document.getElementById('form-message');

// Handle form submission
form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = emailInput.value.trim();

    // Validate email
    if (!isValidEmail(email)) {
        showMessage('Please enter a valid email address', 'error');
        return;
    }

    // Disable form during submission
    setFormLoading(true);

    try {
        // Send data to Google Sheets
        const response = await fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors', // Required for Google Apps Script
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: email,
                timestamp: new Date().toISOString(),
            })
        });

        // Since we're using no-cors mode, we can't read the response
        // We'll assume success if no error was thrown
        showMessage('Thank you! We look forward to updating you soon.', 'success');
        emailInput.value = ''; // Clear the form

    } catch (error) {
        console.error('Error submitting form:', error);
        showMessage('Something went wrong. Please try again later.', 'error');
    } finally {
        setFormLoading(false);
    }
});

// Email validation function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show message to user
function showMessage(message, type) {
    messageDiv.textContent = message;
    messageDiv.className = `form-message ${type}`;

    // Auto-hide success messages after 5 seconds
    if (type === 'success') {
        setTimeout(() => {
            messageDiv.className = 'form-message';
        }, 5000);
    }
}

// Set form loading state
function setFormLoading(isLoading) {
    submitBtn.disabled = isLoading;
    emailInput.disabled = isLoading;
    submitBtn.textContent = isLoading ? 'Submitting...' : 'Sign Me Up!';
}

// Clear any error messages when user starts typing
emailInput.addEventListener('input', () => {
    if (messageDiv.classList.contains('error')) {
        messageDiv.className = 'form-message';
    }
});

// Marquee Animation - JavaScript approach
const marqueeTexts = document.querySelectorAll('.marquee-text textPath');
if (marqueeTexts.length > 0) {
    let offset1 = 0;
    let offset2 = 3600;
    const speed = 0.5;
    const loopPoint = 3600;

    function animateMarquee() {
        // Move both text elements
        offset1 -= speed;
        offset2 -= speed;

        // Loop them back when they go off screen
        if (offset1 <= -loopPoint) {
            offset1 = loopPoint;
        }
        if (offset2 <= -loopPoint) {
            offset2 = loopPoint;
        }

        // Update positions
        marqueeTexts[0].setAttribute('startOffset', offset1);
        marqueeTexts[1].setAttribute('startOffset', offset2);

        requestAnimationFrame(animateMarquee);
    }

    animateMarquee();
}
