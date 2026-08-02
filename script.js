// 1. Dynamic Aurora Nebula & Particles Canvas Background
const canvas = document.getElementById('bgCanvas');
const ctx = canvas.getContext('2d');

let width, height;
let particles = [];

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

class BackgroundParticle {
    constructor() {
        this.reset();
    }
    reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 2 + 0.5;
        this.vx = (Math.random() - 0.5) * 0.3;
        this.vy = (Math.random() - 0.5) * 0.3;
        this.alpha = Math.random() * 0.5 + 0.1;
    }
    update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > width || this.y < 0 || this.y > height) {
            this.reset();
        }
    }
    draw() {
        ctx.fillStyle = `rgba(255, 255, 255, ${this.alpha})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

for (let i = 0; i < 60; i++) {
    particles.push(new BackgroundParticle());
}

function animateBackground() {
    ctx.clearRect(0, 0, width, height);

    // Dynamic Gradient Glowing Orbs
    let time = Date.now() * 0.001;
    
    let g1 = ctx.createRadialGradient(width * 0.2, height * 0.3, 10, width * 0.2, height * 0.3, 400);
    g1.addColorStop(0, 'rgba(16, 185, 129, 0.15)');
    g1.addColorStop(1, 'transparent');
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, width, height);

    let g2 = ctx.createRadialGradient(width * 0.8, height * 0.7, 10, width * 0.8, height * 0.7, 450);
    g2.addColorStop(0, 'rgba(168, 85, 247, 0.18)');
    g2.addColorStop(1, 'transparent');
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, width, height);

    particles.forEach(p => {
        p.update();
        p.draw();
    });

    requestAnimationFrame(animateBackground);
}
animateBackground();


// 2. Interactive Preview Modal Functions
function openPreview(url) {
    const modal = document.getElementById('previewModal');
    const iframe = document.getElementById('previewIframe');
    const extBtn = document.getElementById('externalLinkBtn');

    iframe.src = url;
    extBtn.href = url;
    modal.classList.add('active');
}

function closePreview() {
    const modal = document.getElementById('previewModal');
    const iframe = document.getElementById('previewIframe');
    
    modal.classList.remove('active');
    setTimeout(() => {
        iframe.src = '';
    }, 400);
}

// Close modal when clicking outside the phone
document.getElementById('previewModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closePreview();
    }
});