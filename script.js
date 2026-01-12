let revealedCount = 0;
let noClickCount = 0;

// ১. পেজ পরিবর্তন
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    if(pageId === 'page1') startFireworks();
    window.scrollTo(0,0);
}

// ২. প্রথম পেজের ছবি রিভিল
function revealWord(element) {
    if (!element.classList.contains('revealed')) {
        element.classList.add('revealed');
        revealedCount++;
        
        if (revealedCount === 6) {
            document.getElementById('proposal-buttons').classList.add('show-btn');
        }
    }
}

// ৩. NO বাটন পালানো ও YES বড় হওয়া
function moveNo() {
    noClickCount++;
    let noBtn = document.getElementById('noBtn');
    let yesBtn = document.getElementById('yesBtn');
    
    if (noClickCount < 5) {
        let yesScale = 1 + (noClickCount * 0.5);
        let noScale = 1 - (noClickCount * 0.15);
        yesBtn.style.transform = `scale(${yesScale})`;
        noBtn.style.transform = `scale(${noScale})`;
        
        // Random position
        noBtn.style.position = 'fixed';
        noBtn.style.left = Math.random() * 70 + 'vw';
        noBtn.style.top = Math.random() * 70 + 'vh';
    } else {
        noBtn.style.display = 'none'; // ৫ বার পর উধাও
    }
}

// ৪. ৩য় পেজের নোট
function showNote(msg) {
    document.getElementById('memory-note').innerText = msg;
}

// ৫. আতশবাজি (Firecrackers)
const canvas = document.getElementById('fireworks');
const ctx = canvas.getContext('2d');
function startFireworks() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    let particles = [];
    for(let i=0; i<30; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: canvas.height,
            vx: Math.random() * 4 - 2,
            vy: -Math.random() * 10 - 5,
            color: `hsl(${Math.random()*360}, 100%, 50%)`
        });
    }
    function draw() {
        ctx.clearRect(0,0,canvas.width, canvas.height);
        particles.forEach(p => {
            ctx.fillStyle = p.color;
            ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, Math.PI*2); ctx.fill();
            p.x += p.vx; p.y += p.vy; p.vy += 0.12;
        });
        if(document.getElementById('page1').classList.contains('active')) requestAnimationFrame(draw);
    }
    draw();
}

window.onload = startFireworks;