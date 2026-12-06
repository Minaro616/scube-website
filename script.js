// 1. Latar Belakang Galaksi Interaktif (Bintang & Partikel Debu Kosmik)
const canvas = document.getElementById('space-canvas');
const ctx = canvas.getContext('2d');

let width, height;
let particles = [];

function initCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    particles = [];

    const count = Math.min(Math.floor((width * height) / 11000), 140);
    for (let i = 0; i < count; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 1.8 + 0.4,
            vy: Math.random() * 0.25 + 0.08,
            vx: (Math.random() - 0.5) * 0.12,
            alpha: Math.random() * 0.8 + 0.2,
            twinkleSpeed: Math.random() * 0.02 + 0.005,
            hue: Math.random() > 0.35 ? '#38bdf8' : '#ffffff'
        });
    }
}

function renderSpace() {
    ctx.clearRect(0, 0, width, height);

    for (let p of particles) {
        p.y -= p.vy;
        p.x += p.vx;
        p.alpha += p.twinkleSpeed;

        if (p.alpha >= 1 || p.alpha <= 0.15) {
            p.twinkleSpeed = -p.twinkleSpeed;
        }

        if (p.y < 0) {
            p.y = height;
            p.x = Math.random() * width;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.hue;
        ctx.globalAlpha = Math.max(0.1, Math.min(1, p.alpha));
        ctx.fill();
    }

    requestAnimationFrame(renderSpace);
}

window.addEventListener('resize', initCanvas);
initCanvas();
renderSpace();

// 2. Efek Navbar Saat Halaman Di-scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// 3. Menu Mobile (Hamburger Toggle)
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// 4. Fungsi Notifikasi Toast Dinamis
function showToast(htmlMessage) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-msg');
    toastMsg.innerHTML = htmlMessage;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// 5. Salin IP Server
function copyServerIP() {
    const ip = document.getElementById('server-ip').innerText;
    const copyLabel = document.getElementById('copy-label').querySelector('span');

    navigator.clipboard.writeText(ip).then(() => {
        copyLabel.innerText = 'Tersalin!';
        showToast(`IP <strong>${ip}</strong> berhasil disalin!`);

        setTimeout(() => {
            copyLabel.innerText = 'Salin IP';
        }, 2600);
    });
}

// 6. Store Tab Switcher (Ranks vs Coins)
function switchStoreTab(tabName, btnElement) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    btnElement.classList.add('active');

    document.querySelectorAll('.store-content').forEach(content => content.classList.remove('active'));
    document.getElementById(`tab-${tabName}`).classList.add('active');
}

// 7. Store Checkout Modal
let selectedItem = '';
let selectedPrice = '';

function openCheckout(itemName, itemPrice) {
    selectedItem = itemName;
    selectedPrice = itemPrice;
    document.getElementById('modal-item-name').innerText = itemName;
    document.getElementById('modal-item-price').innerText = itemPrice;
    document.getElementById('checkout-modal').classList.add('open');
}

function closeCheckout() {
    document.getElementById('checkout-modal').classList.remove('open');
}

function closeModalOnBg(event) {
    if (event.target.id === 'checkout-modal') {
        closeCheckout();
    }
}

function submitOrder(event) {
    event.preventDefault();
    const username = document.getElementById('mc-username').value.trim();
    const edition = document.getElementById('mc-edition').value;
    const payment = document.getElementById('payment-method').value;

    // Ganti dengan nomor WhatsApp Admin (format 628xxx)
    const adminWhatsApp = '6285184209674';

    const orderText = `Halo Admin SCUBE.NET, saya ingin order:\n` +
                      `• Item: ${selectedItem}\n` +
                      `• Harga: ${selectedPrice}\n` +
                      `• Username: ${username} (${edition})\n` +
                      `• Pembayaran: ${payment}`;

    const waUrl = `https://wa.me/${adminWhatsApp}?text=${encodeURIComponent(orderText)}`;

    closeCheckout();
    showToast(`Mengarahkan ke WhatsApp untuk order <strong>${selectedItem}</strong>...`);
    
    // Membuka chat WhatsApp di tab baru
    window.open(waUrl, '_blank');
}

// 8. Cek Status Server Live
async function checkServerStatus() {
    const statusText = document.getElementById('server-status');
    try {
        const res = await fetch('https://api.mcsrvstat.us/2/play.scube.net');
        const data = await res.json();

        if (data.online) {
            statusText.innerText = `${data.players.online} / ${data.players.max} Pemain Online`;
        } else {
            statusText.innerText = 'NextEra Survival • Online';
        }
    } catch (err) {
        statusText.innerText = 'NextEra Survival • Siap Bermain';
    }
}
checkServerStatus();

// 9. Smooth Scroll Reveal
const revealItems = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, idx * 80);
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

revealItems.forEach(item => observer.observe(item));