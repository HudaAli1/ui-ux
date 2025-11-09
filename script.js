let currentScreen = 1;
const totalScreens = 27;

// Track last device screen for Smart Charging navigation
let lastDeviceScreen = 5;

// Show specific screen
function showScreen(screenNumber) {
    if (screenNumber < 1 || screenNumber > totalScreens) return;
    
    // Hide all screens
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    // Track device screens for Smart Charging navigation
    if ([5, 19, 20, 21].includes(screenNumber)) {
        lastDeviceScreen = screenNumber;
    }
    
    // Show selected screen
    const targetScreen = document.getElementById(`screen-${screenNumber}`);
    if (targetScreen) {
        targetScreen.classList.add('active');
        currentScreen = screenNumber;
        updateCurrentScreenDisplay();
        
        // Auto-navigate from loading screen (screen 12) to home (screen 13) after 3 seconds
        if (screenNumber === 12) {
            setTimeout(() => {
                showScreen(13);
            }, 3000);
        }
    }
}

// Navigate back to last device screen
function goBackToDevice() {
    showScreen(lastDeviceScreen);
}

// Navigate to previous screen
function previousScreen() {
    if (currentScreen > 1) {
        showScreen(currentScreen - 1);
    }
}

// Navigate to next screen
function nextScreen() {
    if (currentScreen < totalScreens) {
        showScreen(currentScreen + 1);
    }
}

// Update current screen display
function updateCurrentScreenDisplay() {
    const display = document.getElementById('current-screen');
    if (display) {
        display.textContent = currentScreen;
    }
}

// Initialize - show first screen on load
document.addEventListener('DOMContentLoaded', function() {
    showScreen(1);
    updateCurrentScreenDisplay();
});

// Add keyboard navigation
document.addEventListener('keydown', function(event) {
    if (event.key === 'ArrowLeft') {
        previousScreen();
    } else if (event.key === 'ArrowRight') {
        nextScreen();
    }
});

// Update Profile function
function updateProfile() {
    const successMessage = document.getElementById('profile-success-message');
    if (successMessage) {
        successMessage.style.display = 'flex';
        successMessage.style.animation = 'slideInDown 0.3s ease-out';
        
        // Hide message after 3 seconds
        setTimeout(() => {
            successMessage.style.animation = 'slideOutUp 0.3s ease-out';
            setTimeout(() => {
                successMessage.style.display = 'none';
            }, 300);
        }, 3000);
    }
}
