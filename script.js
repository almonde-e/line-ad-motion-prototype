// AD Motion Prototype Script

let gradientShown = false;
let gradientTimeout;
let currentAttention = 'pulse';

// Attention getter animations
const attentionTypes = ['pulse', 'shake', 'bounce', 'wiggle', 'flash', 'tilt', 'jello', 'heartbeat'];

// Show gradient after 2 seconds with attention animation
function showGradient() {
    const gradientOverlay = document.getElementById('gradientOverlay');
    const adText = document.getElementById('adText');
    const adLabelDark = document.getElementById('adLabelDark');
    const adLabelWhite = document.getElementById('adLabelWhite');
    const adContainer = document.getElementById('activityAdContainer');

    if (gradientOverlay && adText && adLabelDark && !gradientShown) {
        // Add attention animation to container
        if (adContainer) {
            adContainer.classList.add(`attention-${currentAttention}`);

            // Remove animation class after it completes
            setTimeout(() => {
                adContainer.classList.remove(`attention-${currentAttention}`);
            }, 1000);
        }

        // Show gradient and text
        gradientOverlay.classList.add('show');
        adText.classList.add('show');
        adLabelDark.classList.add('show');

        // Hide white label when gradient appears
        if (adLabelWhite) {
            adLabelWhite.classList.add('hide');
        }

        gradientShown = true;
        console.log(`Gradient shown with ${currentAttention} attention animation`);
    }
}

// Change attention animation type
function setAttention(type) {
    if (attentionTypes.includes(type)) {
        currentAttention = type;
        const btn = document.querySelector(`[data-attention="${type}"]`);
        if (btn) {
            document.querySelectorAll('.attention-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        }
        console.log(`Attention animation changed to: ${type}`);
    }
}

window.setAttention = setAttention;

// Start gradient animation timer
function startGradientTimer() {
    gradientTimeout = setTimeout(showGradient, 2000);
}

// Reset gradient state
function resetGradient() {
    clearTimeout(gradientTimeout);
    const gradientOverlay = document.getElementById('gradientOverlay');
    const adText = document.getElementById('adText');
    const adLabelDark = document.getElementById('adLabelDark');
    const adLabelWhite = document.getElementById('adLabelWhite');

    if (gradientOverlay && adText && adLabelDark) {
        gradientOverlay.classList.remove('show');
        adText.classList.remove('show');
        adLabelDark.classList.remove('show');
    }

    // Show white label again
    if (adLabelWhite) {
        adLabelWhite.classList.remove('hide');
    }

    gradientShown = false;
}

// Current motion type (change this to test different motions)
let currentMotion = 1; // 1-6 available

// Motion descriptions
const motionDescriptions = {
    1: 'Scale from Activity AD - Natural expansion',
    2: 'Circular Reveal - Dramatic circle expand',
    3: 'Slide Up - Simple slide from bottom',
    4: 'Fade + Scale - Smooth and elegant',
    5: 'Rectangular Expand - Precise area expand',
    6: 'Bounce Scale - Playful bouncy effect'
};

// Show fullscreen AD
function showFullscreenAd() {
    const fullscreenAd = document.getElementById('fullscreenAd');
    const video = document.getElementById('fullscreenVideo');

    if (fullscreenAd) {
        // Add motion class
        fullscreenAd.classList.add(`motion-${currentMotion}`);
        fullscreenAd.classList.add('show');

        // Play video
        if (video) {
            video.play().catch(err => console.log('Video autoplay prevented:', err));
        }

        console.log(`Fullscreen AD shown with motion-${currentMotion}`);
    }
}

// Change motion type
function setMotion(motionNumber) {
    if (motionNumber >= 1 && motionNumber <= 6) {
        const fullscreenAd = document.getElementById('fullscreenAd');
        const descriptionEl = document.getElementById('motionDescription');

        // Remove old motion class
        for (let i = 1; i <= 6; i++) {
            fullscreenAd.classList.remove(`motion-${i}`);
        }

        currentMotion = motionNumber;

        // Update description
        if (descriptionEl) {
            descriptionEl.textContent = motionDescriptions[motionNumber];
        }

        // Update button states
        document.querySelectorAll('.motion-btn').forEach(btn => {
            btn.classList.remove('active');
            if (parseInt(btn.dataset.motion) === motionNumber) {
                btn.classList.add('active');
            }
        });

        console.log(`Motion changed to: ${motionNumber}`);
    }
}

// Motion button click handlers
document.querySelectorAll('.motion-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const motionNumber = parseInt(this.dataset.motion);
        setMotion(motionNumber);
    });
});

// Attention button click handlers
document.querySelectorAll('.attention-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const attentionType = this.dataset.attention;
        setAttention(attentionType);
    });
});

// Make functions available globally
window.setMotion = setMotion;

// Hide fullscreen AD and keep gradient shown (go to step 2)
function hideFullscreenAd() {
    const fullscreenAd = document.getElementById('fullscreenAd');
    const video = document.getElementById('fullscreenVideo');

    if (fullscreenAd) {
        fullscreenAd.classList.remove('show');

        // Pause and reset video
        if (video) {
            video.pause();
            video.currentTime = 0;
        }

        console.log('Fullscreen AD hidden');

        // Keep gradient shown (step 2 state)
        // Don't reset, just keep the gradient overlay visible
        if (!gradientShown) {
            showGradient();
        }
    }
}

// Activity AD click handler
const activityAd = document.getElementById('activityAd');
if (activityAd) {
    activityAd.addEventListener('click', function() {
        console.log('Activity AD clicked');
        clearTimeout(gradientTimeout);
        showFullscreenAd();
    });
}

// Close button click handler
const closeButton = document.getElementById('closeButton');
if (closeButton) {
    closeButton.addEventListener('click', function(e) {
        e.stopPropagation();
        console.log('Close button clicked');
        hideFullscreenAd();
    });
}

// Fullscreen CTA button click handler
const fullscreenCtaButton = document.querySelector('.fullscreen-cta-button');
if (fullscreenCtaButton) {
    fullscreenCtaButton.addEventListener('click', function() {
        console.log('Fullscreen CTA clicked - Learn more');
        // Add your CTA action here
    });
}

// Sound button toggle
const soundButton = document.querySelector('.sound-button');
if (soundButton) {
    soundButton.addEventListener('click', function() {
        this.classList.toggle('active');
        console.log('Sound toggled');
    });
}

// CTA Button click handler
const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
    ctaButton.addEventListener('click', function() {
        console.log('CTA clicked - Learn more');
        // Add your CTA action here
    });
}

// Smooth scroll behavior
const scrollableContent = document.querySelector('.scrollable-content');
if (scrollableContent) {
    let isScrolling;
    scrollableContent.addEventListener('scroll', function() {
        window.clearTimeout(isScrolling);
        isScrolling = setTimeout(function() {
            console.log('Scrolling ended');
        }, 150);
    });
}

// Start gradient timer on page load
startGradientTimer();

console.log('AD Motion Prototype v2 loaded');
