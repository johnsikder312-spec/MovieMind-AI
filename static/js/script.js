// Theme toggle functionality
document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        themeToggle.innerHTML = '<i class="bi bi-sun-fill"></i>';
    } else {
        body.classList.add('light-mode');
        themeToggle.innerHTML = '<i class="bi bi-moon-stars-fill"></i>';
    }
    
    // Toggle theme
    themeToggle.addEventListener('click', function() {
        if (body.classList.contains('light-mode')) {
            body.classList.remove('light-mode');
            body.classList.add('dark-mode');
            themeToggle.innerHTML = '<i class="bi bi-sun-fill"></i>';
            localStorage.setItem('theme', 'dark');
        } else {
            body.classList.remove('dark-mode');
            body.classList.add('light-mode');
            themeToggle.innerHTML = '<i class="bi bi-moon-stars-fill"></i>';
            localStorage.setItem('theme', 'light');
        }
    });
    
    // Prediction form handling
    const predictionForm = document.getElementById('predictionForm');
    if (predictionForm) {
        predictionForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const reviewInput = document.getElementById('reviewInput');
            const review = reviewInput.value.trim();
            
            if (!review) {
                alert('Please enter a movie review!');
                return;
            }
            
            // Show loading state
            const submitBtn = document.getElementById('submitBtn');
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Analyzing...';
            submitBtn.disabled = true;
            
            // Hide previous result
            const resultCard = document.getElementById('resultCard');
            const errorAlert = document.getElementById('errorAlert');
            resultCard.style.display = 'none';
            errorAlert.style.display = 'none';
            
            try {
                const response = await fetch('/predict', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: `review=${encodeURIComponent(review)}`
                });
                
                const data = await response.json();
                
                if (response.ok) {
                    // Display result
                    displayResult(data);
                    // Refresh history (optional: we could just add to DOM instead of reloading)
                    setTimeout(() => location.reload(), 1000);
                } else {
                    // Show error
                    errorAlert.textContent = data.error;
                    errorAlert.style.display = 'block';
                }
            } catch (error) {
                errorAlert.textContent = 'An error occurred. Please try again.';
                errorAlert.style.display = 'block';
            } finally {
                // Restore button
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
            }
        });
    }
});

function displayResult(data) {
    const resultCard = document.getElementById('resultCard');
    const sentimentText = document.getElementById('sentimentText');
    const confidenceText = document.getElementById('confidenceText');
    const confidenceBar = document.getElementById('confidenceBar');
    const explanationText = document.getElementById('explanationText');
    
    sentimentText.innerHTML = `${data.emoji} Sentiment: ${data.sentiment}`;
    confidenceText.innerHTML = `⭐ Confidence: ${data.confidence}%`;
    confidenceBar.style.width = `${data.confidence}%`;
    confidenceBar.className = `confidence-bar ${data.sentiment.toLowerCase()}`;
    explanationText.innerHTML = `✅ ${data.explanation}`;
    
    resultCard.style.display = 'block';
    resultCard.classList.add('fade-in');
}
