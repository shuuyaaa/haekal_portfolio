// ====== ACTIVE 1: FIXED OPTIMIZED 1.5s PRELOADER ======
window.addEventListener('DOMContentLoaded', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
        }, 1500);
    }
});

// ====== ACTIVE 2: ADVANCED SPRING PHYSICAL LANYARD FOLLOW ENGINE ======
const lanyardBounds = document.getElementById('lanyard-bounds');
const lanyardFollower = document.getElementById('lanyard-follower');

if (lanyardBounds && lanyardFollower) {
    let targetX = 100, targetY = 30; 
    let currentX = 100, currentY = 30;
    let rotX = 0, rotY = 0;

    lanyardBounds.addEventListener('mousemove', (e) => {
        const rect = lanyardBounds.getBoundingClientRect();
        const relX = e.clientX - rect.left;
        const relY = e.clientY - rect.top;
        
        targetX = (relX * 0.4) + 20; 
        targetY = (relY * 0.2) + 10;

        const diffX = e.clientX - (rect.left + rect.width / 2);
        const diffY = e.clientY - (rect.top + rect.height / 2);
        rotY = (diffX / (rect.width / 2)) * 25;
        rotX = -(diffY / (rect.height / 2)) * 25;
    });

    lanyardBounds.addEventListener('mouseleave', () => {
        targetX = 100; targetY = 30; rotX = 0; rotY = 0;
    });

    function animateLanyard() {
        currentX += (targetX - currentX) * 0.08;
        currentY += (targetY - currentY) * 0.08;
        
        lanyardFollower.style.left = `${currentX}px`;
        lanyardFollower.style.top = `${currentY}px`;
        lanyardFollower.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
        
        requestAnimationFrame(animateLanyard);
    }
    animateLanyard();
}

// ====== ACTIVE 3: PORTFOLIO SHOWCASE TAB INTERACTION ======
const tabButtons = document.querySelectorAll('.tab-pill-btn');
const panes = document.querySelectorAll('.matrix-pane');

tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        tabButtons.forEach(b => b.classList.remove('active'));
        panes.forEach(p => p.classList.remove('active'));

        btn.classList.add('active');
        const targetId = `pane-${btn.getAttribute('data-target')}`;
        const activePane = document.getElementById(targetId);
        
        if (activePane) {
            activePane.classList.add('active');
        }
    });
});

// ====== ACTIVE 4: AUTOMATION THEMING CONTROLLER ======
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const themeIcon = themeToggle.querySelector('i');

themeToggle.addEventListener('click', () => {
    if (body.getAttribute('data-theme') === 'dark') {
        body.setAttribute('data-theme', 'light');
        themeIcon.className = 'fa-solid fa-sun';
    } else {
        body.setAttribute('data-theme', 'dark');
        themeIcon.className = 'fa-solid fa-moon';
    }
});

// ====== ACTIVE 5: BRUTALIST SYSTEM TYPING SCRIPT ======
const typingText = document.getElementById('typing-text');
const phrase = "Building Technology, People & Impact _";
let charIndex = 0;

function executeTyping() {
    if (charIndex < phrase.length) {
        typingText.innerHTML += phrase.charAt(charIndex);
        charIndex++;
        setTimeout(executeTyping, 100);
    }
}
document.addEventListener('DOMContentLoaded', () => {
    if (typingText) executeTyping();
});
