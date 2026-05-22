// State Data Configuration
const orderStates = [
    {
        step: 0,
        badgeText: "Order Received",
        badgeClass: "processing",
        cardClass: "",
        titleHtml: "Your order is <br><span class='highlight-text'>placed</span>",
        desc: "We have received your order and sent it to the restaurant.",
        imageContent: "📝🐼",
        showTimeBox: false
    },
    {
        step: 1,
        badgeText: "In Processing",
        badgeClass: "processing",
        cardClass: "",
        titleHtml: "Your order is <br><span class='highlight-text'>in making</span>",
        desc: "Our chef is preparing your food with love. Please wait while we make it perfect!",
        imageContent: "👨‍🍳🐼",
        showTimeBox: false
    },
    {
        step: 2,
        badgeText: "On The Way",
        badgeClass: "processing",
        cardClass: "",
        titleHtml: "Your order is <br><span class='highlight-text'>on the way</span>",
        desc: "Our rider has picked up your food and is heading to your location.",
        imageContent: "🛵🐼",
        showTimeBox: false
    },
    {
        step: 3,
        badgeText: "Delivered",
        badgeClass: "delivered",
        cardClass: "delivered-state",
        titleHtml: "Your order has been <br><span class='highlight-text'>delivered!</span>",
        desc: "Enjoy your meal! <br>Thank you for choosing MinPanda Food.",
        // Placeholder for the image you will provide later
        imageContent: "<img src='assets/pic01.jpg' alt='Delivered' style='width:100%; height:auto; border-radius:8px;'>",
        showTimeBox: true
    }
];

// DOM Elements
const steps = document.querySelectorAll('.step');
const progressFill = document.getElementById('progress-fill');
const bannerCard = document.getElementById('banner-card');
const bannerImageContainer = document.getElementById('banner-image-container');
const bannerHighlight = document.getElementById('banner-highlight'); // Replaced whole H3
const bannerTitleContainer = bannerCard.querySelector('h3');
const bannerDesc = document.getElementById('banner-desc');
const deliveredTimeBox = document.getElementById('delivered-time-box');
const topStatusBadge = document.getElementById('top-status-badge');
const topStatusText = document.getElementById('top-status-text');

// Initialize Status (Starts at "In Making" - step 1)
let currentStep = 1;
updateUI(currentStep);

// Add Click Listeners to Progress Steps
steps.forEach(step => {
    step.addEventListener('click', function() {
        const clickedStepIndex = parseInt(this.getAttribute('data-step'));
        updateUI(clickedStepIndex);
    });
});

function updateUI(stepIndex) {
    const stateData = orderStates[stepIndex];

    // 1. Update Progress Tracker Visuals
    const fillPercentages = ["0%", "33%", "66%", "100%"];
    progressFill.style.width = fillPercentages[stepIndex];
    
    // Change line color if fully delivered
    if (stepIndex === 3) {
        progressFill.style.backgroundColor = "var(--primary-yellow)"; 
    } else {
        progressFill.style.backgroundColor = "var(--primary-yellow)";
    }

    steps.forEach((step, index) => {
        // Reset classes
        step.classList.remove('active', 'delivered-active');
        
        if (index <= stepIndex) {
            // If it's the last step (delivered) and it is active, make it green
            if (index === 3 && stepIndex === 3) {
                step.classList.add('delivered-active');
            } else {
                step.classList.add('active');
            }
        }
    });

    // 2. Update Top Badge
    topStatusBadge.className = `status-badge ${stateData.badgeClass}`;
    topStatusText.innerText = stateData.badgeText;
    
    // Switch icon for top badge
    const badgeIcon = topStatusBadge.querySelector('i');
    if(stateData.badgeClass === 'delivered') {
        badgeIcon.className = 'fa-regular fa-circle-check';
    } else {
        badgeIcon.className = 'fa-regular fa-clock';
    }

    // 3. Update Banner Card Background
    bannerCard.className = `banner-card ${stateData.cardClass}`;

    // 4. Update Banner Content
    bannerTitleContainer.innerHTML = stateData.titleHtml;
    bannerDesc.innerHTML = stateData.desc;
    bannerImageContainer.innerHTML = stateData.imageContent;

    // 5. Toggle Delivered Time Box
    if (stateData.showTimeBox) {
        deliveredTimeBox.style.display = 'block';
    } else {
        deliveredTimeBox.style.display = 'none';
    }
}