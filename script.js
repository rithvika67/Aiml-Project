/* ---
Credit Risk Analyzer JavaScript
Author: Gemini
--- */

// Wait for the DOM to be fully loaded before running scripts
document.addEventListener("DOMContentLoaded", () => {

    // --- Global: Mobile Navigation Toggle ---
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            // This is a placeholder for a real mobile menu.
            // For now, it just shows it's clickable.
            // A full implementation would toggle a 'show' class.
            alert('Mobile menu clicked! (Full menu would toggle here)');
        });
    }

    // --- Page: login.html ---
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent actual form submission
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const errorMessage = document.getElementById('login-error');

            // Simple front-end validation
            if (email === "" || password === "") {
                errorMessage.textContent = "Please fill in all fields.";
                errorMessage.style.display = "block";
            } else if (!validateEmail(email)) {
                errorMessage.textContent = "Please enter a valid email address.";
                errorMessage.style.display = "block";
            } else if (password.length < 8) {
                errorMessage.textContent = "Password must be at least 8 characters.";
                errorMessage.style.display = "block";
            } else {
                // Validation passed!
                errorMessage.style.display = "none";
                
                // Simulate a successful login
                localStorage.setItem('loggedInUser', email.split('@')[0]);
                
                // Redirect to the dashboard
                window.location.href = 'dashboard.html';
            }
        });
    }

    // --- Page: dashboard.html ---
    const welcomeMessage = document.getElementById('welcome-message');
    if (welcomeMessage) {
        // Personalize the welcome message
        const user = localStorage.getItem('loggedInUser');
        if (user) {
            // Capitalize the first letter
            const capitalizedUser = user.charAt(0).toUpperCase() + user.slice(1);
            welcomeMessage.textContent = `Welcome Back, ${capitalizedUser}!`;
        }
    }

    // --- Page: analyze.html ---
    const analysisForm = document.getElementById('analysis-form');
    if (analysisForm) {
        analysisForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent form submission

            // 1. Get form values
            // We use parseFloat/parseInt to convert the text input to numbers
            const income = parseFloat(document.getElementById('annual-income').value);
            const score = parseInt(document.getElementById('credit-score').value);
            const loans = parseInt(document.getElementById('existing-loans').value);
            const history = document.getElementById('repayment-history').value;
            
            // --- *** VALIDATION FIX *** ---
            // Check if any field is empty or not a valid number (NaN)
            // This ensures the model only runs with complete data.
            if (!income || !score || !loans || history === "" || isNaN(income) || isNaN(score) || isNaN(loans)) {
                alert("Please fill in all fields with valid data to run the analysis.");
                return; // Stop the function from running
            }
            // --- *** END FIX *** ---

            // 2. Run the simulated ML logic
            const result = simulateMLAnalysis(income, score, loans, history);

            // 3. Display the results
            displayAnalysisResults(result);
        });
    }

    // --- Helper Functions ---

    /**
     * Validates email format using a simple regex.
     * @param {string} email - The email to validate.
     * @returns {boolean} - True if valid, false if not.
     */
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    }

    /**
     * SIMULATED MACHINE LEARNING LOGIC
     * This function mimics a prediction model for a college project.
     * @returns {object} - An object with classification and regression results.
     */
    function simulateMLAnalysis(income, score, loans, history) {
        // Start with a base probability score (e.g., 50%)
        let defaultProbability = 50.0;

        // Adjust based on Credit Score (Most important factor)
        if (score > 750) {
            defaultProbability -= 30; // Very low risk
        } else if (score > 680) {
            defaultProbability -= 15; // Low risk
        } else if (score < 600) {
            defaultProbability += 20; // High risk
        }

        // Adjust based on Annual Income
        if (income > 100000) {
            defaultProbability -= 10; // Low risk
        } else if (income < 40000) {
            defaultProbability += 10; // Higher risk
        }

        // Adjust based on Existing Loans
        if (loans > 4) {
            defaultProbability += 15; // High risk
        } else if (loans > 2) {
            defaultProbability += 5; // Medium risk
        }

        // Adjust based on Repayment History
        if (history === 'poor') {
            defaultProbability += 25; // Very high risk
        } else if (history === 'fair') {
            defaultProbability += 10; // Medium risk
        } else if (history === 'good') {
            defaultProbability -= 15; // Very low risk
        }

        // Clamp the probability between a realistic range (e.g., 2% to 95%)
        defaultProbability = Math.max(2.0, Math.min(95.0, defaultProbability));

        // Determine Classification based on Regression probability
        let classification = 'Medium Risk';
        let badgeClass = 'badge-medium';
        let recommendation = 'Further review recommended.';
        let icon = 'fa-exclamation-triangle';

        if (defaultProbability < 30.0) {
            classification = 'Low Risk';
            badgeClass = 'badge-low';
            recommendation = 'Applicant is a low risk. Loan approval recommended.';
            icon = 'fa-check-circle';
        } else if (defaultProbability > 65.0) {
            classification = 'High Risk';
            badgeClass = 'badge-high';
            recommendation = 'Applicant is a high risk. Loan denial recommended.';
            icon = 'fa-times-circle';
        }

        return {
            probability: defaultProbability.toFixed(1),
            classification: classification,
            badge: badgeClass,
            recommendation: recommendation,
            icon: icon
        };
    }

    /**
     * Updates the DOM to show the analysis results with animation.
     * @param {object} result - The result object from simulateMLAnalysis.
     */
    function displayAnalysisResults(result) {
        const resultsContainer = document.getElementById('results-container');
        
        // --- NEW/IMPROVED OUTPUT REFERENCES ---
        const classificationBadge = document.getElementById('classification-badge');
        const classificationIcon = document.getElementById('classification-icon');
        const regressionOutput = document.getElementById('regression-output');
        const recommendationText = document.getElementById('recommendation-text');
        
        // Update content
        classificationBadge.textContent = result.classification;
        regressionOutput.textContent = `${result.probability}%`;
        recommendationText.textContent = result.recommendation;

        // Update badge and icon classes
        classificationBadge.className = 'badge'; // Reset classes
        classificationBadge.classList.add(result.badge);
        
        classificationIcon.className = 'fas'; // Reset classes
        classificationIcon.classList.add(result.icon);
        classificationIcon.classList.add(result.badge.replace('badge-', 'icon-')); // e.g., icon-low

        // Show the container with an animation
        resultsContainer.style.display = 'block';
        resultsContainer.classList.add('result-show-animation');
        
        // Scroll to results on mobile
        if (window.innerWidth < 992) {
            resultsContainer.scrollIntoView({ behavior: 'smooth' });
        }
    }

});