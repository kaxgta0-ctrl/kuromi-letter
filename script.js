// =========================================================================
// 1. GENERATE BACKGROUND TWINKLING STARS
// =========================================================================
const starsContainer = document.getElementById('stars-container');
const numberOfStars = 50;

for (let i = 0; i < numberOfStars; i++) {
    const star = document.createElement('div');
    star.classList.add('star');
    
    const size = Math.random() * 4 + 2;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.setProperty('--duration', `${Math.random() * 3 + 2}s`);
    
    starsContainer.appendChild(star);
}

// =========================================================================
// 2. GENERATE FLOATING BACKGROUND DECORATIONS
// =========================================================================
const decoContainer = document.getElementById('decorations-container');
const decoPool = ['💀', '💜', '🖤', '🎀', '🦇', '✨'];
const maxDecorations = 15;

function spawnDecoration() {
    if (decoContainer.children.length >= maxDecorations) return;

    const deco = document.createElement('div');
    deco.classList.add('floating-deco');
    deco.innerText = decoPool[Math.floor(Math.random() * decoPool.length)];

    const size = Math.random() * 20 + 20;
    const startX = Math.random() * 100;
    const duration = Math.random() * 8 + 12;
    const driftDistance = (Math.random() * 100 - 50) + 'px';
    const rotation = (Math.random() * 360 - 180) + 'deg';

    deco.style.fontSize = `${size}px`;
    deco.style.left = `${startX}%`;
    deco.style.setProperty('--duration', `${duration}s`);
    deco.style.setProperty('--drift-distance', driftDistance);
    deco.style.setProperty('--rotation', rotation);

    decoContainer.appendChild(deco);

    setTimeout(() => {
        deco.remove();
    }, duration * 1000);
}

setInterval(spawnDecoration, 1500);
for (let i = 0; i < 5; i++) {
    setTimeout(spawnDecoration, Math.random() * 3000);
}

// =========================================================================
// 3. BACKGROUND MUSIC TOGGLE
// =========================================================================
const musicBtn = document.getElementById('music-btn');
const bgMusic = document.getElementById('bg-music');
let isPlaying = false;

musicBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Avoid triggering book action on music press
    if (!isPlaying) {
        bgMusic.play().catch(err => console.log("Audio blocked: ", err));
        musicBtn.innerText = "⏸️ Mute Music";
        isPlaying = true;
    } else {
        bgMusic.pause();
        musicBtn.innerText = "🎵 Play Music";
        isPlaying = false;
    }
});

// =========================================================================
// 4. UNIFIED MULTI-PAGE 3D DIARY CLICK LOGIC (EVENT DELEGATION)
// =========================================================================
const diaryTrigger = document.getElementById('diary-trigger');
const book = diaryTrigger.querySelector('.book');
const diaryLock = diaryTrigger.querySelector('.diary-lock');
const page1 = document.getElementById('flippable-page-1');
const page2 = document.getElementById('flippable-page-2');
const instructionText = document.querySelector('.instruction-text');

diaryTrigger.addEventListener('click', (e) => {
    const isOpen = book.classList.contains('open');

    // STATE A: The book is completely closed. Open it first!
    if (!isOpen) {
        diaryLock.innerText = '🔓';
        createHeartsBurst();
        
        setTimeout(() => {
            book.classList.add('open');
            instructionText.innerText = "Tap pages to flip!";
        }, 150);
        return; // Halt here so we don't flip pages on the same click
    }

    // STATE B: Book is open. Detect click targets to turn pages sequentially.
    const clickedLeftBase = e.target.closest('.page-left-base');
    const clickedRightBase = e.target.closest('.page-right-base');
    const clickedPage1 = e.target.closest('#flippable-page-1');
    const clickedPage2 = e.target.closest('#flippable-page-2');

    // --- CASE 1: Turning pages FORWARD (Right side clicked) ---
    if (clickedRightBase || (clickedPage1 && !page1.classList.contains('flipped')) || (clickedPage2 && !page2.classList.contains('flipped'))) {
        if (!page1.classList.contains('flipped')) {
            page1.classList.add('flipped');
            // Drop z-index of page 1 when flipped to let page 2 sit cleanly on top
            setTimeout(() => { page1.style.zIndex = "3"; }, 300);
            createHeartsBurst();
        } else if (!page2.classList.contains('flipped')) {
            page2.classList.add('flipped');
            setTimeout(() => { page2.style.zIndex = "3"; }, 300);
            createHeartsBurst();
        }
    }
    // --- CASE 2: Turning pages BACKWARD (Left side clicked) ---
    else if (clickedLeftBase || (clickedPage1 && page1.classList.contains('flipped')) || (clickedPage2 && page2.classList.contains('flipped'))) {
        if (page2.classList.contains('flipped')) {
            page2.style.zIndex = "4";
            page2.classList.remove('flipped');
            createHeartsBurst();
        } else if (page1.classList.contains('flipped')) {
            page1.style.zIndex = "5";
            page1.classList.remove('flipped');
            createHeartsBurst();
        }
    }
});

// Sparking Purple Hearts Generator
function createHeartsBurst() {
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerHTML = '💜';
        
        heart.style.left = `${45 + (Math.random() * 10 - 5)}%`;
        heart.style.bottom = '20px';
        
        heart.style.setProperty('--duration', `${Math.random() * 2 + 2}s`);
        heart.style.setProperty('--rotation', `${Math.random() * 360}deg`);
        heart.style.fontSize = `${Math.random() * 20 + 15}px`;
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 4000);
    }
}