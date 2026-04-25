/* ===== LOADER ===== */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.querySelector('.loader').classList.add('hidden');
  }, 1200);
});

/* ===== SCROLL PROGRESS BAR ===== */
const scrollProgress = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPercent = (scrollTop / docHeight) * 100;
  scrollProgress.style.width = scrollPercent + '%';
});

/* ===== NAVBAR SCROLL EFFECT ===== */
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

/* ===== MOBILE NAV ===== */
const hamburger = document.querySelector('.hamburger');
const mobileNav = document.querySelector('.mobile-nav');
const mobileLinks = mobileNav.querySelectorAll('a');

hamburger.addEventListener('click', () => {
  mobileNav.classList.toggle('open');
  document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
});

mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileNav.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ===== SCROLL REVEAL ===== */
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

/* ===== SMOOTH SCROLL ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ===== COUNTER ANIMATION ===== */
const counters = document.querySelectorAll('.num');
let countersDone = false;

const animateCounters = () => {
  if (countersDone) return;
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'));
    const suffix = counter.getAttribute('data-suffix') || '';
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const update = () => {
      current += step;
      if (current < target) {
        counter.textContent = Math.floor(current) + suffix;
        requestAnimationFrame(update);
      } else {
        counter.textContent = target + suffix;
      }
    };
    update();
  });
  countersDone = true;
};

const statsSection = document.querySelector('.about-stats');
if (statsSection) {
  const statsObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      animateCounters();
    }
  }, { threshold: 0.5 });
  statsObserver.observe(statsSection);
}

/* ===== CHATBOT DEMO ===== */
const chatMessages = document.querySelector('.chat-messages');
const chatInput = document.querySelector('.chat-input input');
const chatSendBtn = document.querySelector('.chat-input button');

const botResponses = [
  "Pangong Lake is a breathtaking high-altitude lake at 4,350m. Best visited June–September for stunning turquoise waters! 🏔️",
  "I recommend spending at least 5–7 days in Ladakh. This allows time to acclimatize and explore key sites like Pangong, Nubra Valley, and Leh. 🗓️",
  "The best time to visit Ladakh is June to September. Roads are open, weather is pleasant (15–30°C), and festivals like Hemis are on! ☀️",
  "For AMS prevention: Stay hydrated, avoid exertion on day 1–2, ascend gradually, and carry Diamox as a precaution. Rest well the first night in Leh! 💊",
  "Must-try local dishes: Thukpa (noodle soup), Momos, Skyu (pasta stew), and Butter Tea. Visit Chopsticks Noodle Bar in Leh! 🍜",
  "You'll need an Inner Line Permit (ILP) for Nubra Valley, Pangong Lake, and other restricted areas. Apply online or at the DC office in Leh. 📋",
  "Top monasteries to visit: Thiksey, Hemis, Diskit, and Lamayuru. Each has unique architecture and history spanning centuries! 🏯",
  "Khardung La (5,359m) is one of the world's highest motorable passes. Dress warmly and don't stay too long at the summit due to thin air! 🏔️"
];

let responseIndex = 0;

function addMessage(text, type) {
  const msg = document.createElement('div');
  msg.classList.add('chat-msg', type);
  msg.textContent = text;
  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function handleSend() {
  const text = chatInput.value.trim();
  if (!text) return;

  addMessage(text, 'user');
  chatInput.value = '';

  // Simulate typing delay
  setTimeout(() => {
    addMessage(botResponses[responseIndex % botResponses.length], 'bot');
    responseIndex++;
  }, 800 + Math.random() * 600);
}

if (chatSendBtn) {
  chatSendBtn.addEventListener('click', handleSend);
}
if (chatInput) {
  chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSend();
  });
}

/* ===== TRIP PLANNER FORM ===== */
const plannerForm = document.getElementById('planner-form');
if (plannerForm) {
  plannerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = plannerForm.querySelector('.btn-submit');
    const originalText = btn.textContent;
    btn.textContent = '✓ Plan Submitted!';
    btn.style.background = 'linear-gradient(135deg, #4ade80, #22d3ee)';
    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.background = '';
      plannerForm.reset();
    }, 2500);
  });
}

/* ===== PARALLAX HERO ===== */
const heroBg = document.querySelector('.hero-bg img');
if (heroBg) {
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (scrolled < window.innerHeight) {
      heroBg.style.transform = `translateY(${scrolled * 0.3}px) scale(1.05)`;
    }
  });
}
