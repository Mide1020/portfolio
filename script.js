/* ============================================
   PORTFOLIO SCRIPTS — Backend Developer
   ============================================ */

/* ──────────────────────────────────────────
   1. CUSTOM CURSOR
   Moves a dot + ring that follow the mouse.
   The ring scales up when hovering links/cards.
────────────────────────────────────────── */
const cursor     = document.getElementById('cursor');
const cursorRing = document.getElementById('cursorRing');

let mx = 0, my = 0; // mouse position (instant)
let rx = 0, ry = 0; // ring position  (lagged)

document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
});

function animateCursor() {
  // Dot snaps instantly to mouse
  cursor.style.transform = `translate(${mx - 5}px, ${my - 5}px)`;

  // Ring follows with a smooth lag
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  cursorRing.style.transform = `translate(${rx - 18}px, ${ry - 18}px)`;

  requestAnimationFrame(animateCursor);
}
animateCursor();

// Expand ring on hover over interactive elements
document.querySelectorAll('a, button, .stack-item, .project-card, .menu-toggle').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursorRing.style.width   = '56px';
    cursorRing.style.height  = '56px';
    cursorRing.style.opacity = '0.8';
    cursorRing.style.borderColor = 'var(--accent)';
  });
  el.addEventListener('mouseleave', () => {
    cursorRing.style.width   = '36px';
    cursorRing.style.height  = '36px';
    cursorRing.style.opacity = '0.5';
    cursorRing.style.transform = `translate(${rx - 18}px, ${ry - 18}px)`; // Reset any magnetic pull
  });
});

// Magnetic Effect for Buttons
document.querySelectorAll('.btn, .nav-links a').forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    // Pull the button slightly
    btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    // Pull the ring towards the button center
    rx += (e.clientX - rx) * 0.2;
    ry += (e.clientY - ry) * 0.2;
  });

  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
  });
});


/* ──────────────────────────────────────────
   2. NAVIGATION & SCROLL
────────────────────────────────────────── */
const nav = document.querySelector('nav');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('active');
  navLinks.classList.toggle('active');
});

// Close menu when clicking a link
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    menuToggle.classList.remove('active');
    navLinks.classList.remove('active');
  });
});


/* ──────────────────────────────────────────
   2. TYPING ANIMATION
   Cycles through role words in the hero section,
   typing and deleting each one.

   ✏️ CUSTOMISE: Edit the words array below
   to change what gets typed in the hero.
────────────────────────────────────────── */
const words = [
  'Python Developer.',
  'JavaScript Enthusiast.',
  'API Architect.',
  'SQL & Database Expert.',
  'Backend Specialist.',
];

let wordIndex    = 0;  // which word we're on
let charIndex    = 0;  // how many characters typed
let isDeleting   = false;

const typedEl = document.getElementById('typed');

function typeLoop() {
  const currentWord = words[wordIndex];

  if (!isDeleting) {
    // Typing forward
    typedEl.textContent = currentWord.slice(0, ++charIndex);
    if (charIndex === currentWord.length) {
      // Finished typing — pause then start deleting
      isDeleting = true;
      setTimeout(typeLoop, 1800);
      return;
    }
  } else {
    // Deleting
    typedEl.textContent = currentWord.slice(0, --charIndex);
    if (charIndex === 0) {
      // Finished deleting — move to next word
      isDeleting = false;
      wordIndex  = (wordIndex + 1) % words.length;
    }
  }

  setTimeout(typeLoop, isDeleting ? 60 : 100);
}

typeLoop();


/* ──────────────────────────────────────────
   3. SCROLL REVEAL
   Elements with class="reveal" fade + slide up
   when they enter the viewport.
────────────────────────────────────────── */
const revealEls = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger each visible element slightly
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 80);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => observer.observe(el));

/* ──────────────────────────────────────────
   4. INTERACTIVE TERMINAL
────────────────────────────────────────── */
const terminalInput = document.getElementById('terminalInput');
const terminalBody = document.querySelector('.terminal-body');

if (terminalInput) {
  terminalInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const command = terminalInput.textContent.trim().toLowerCase();
      handleCommand(command);
      terminalInput.textContent = '';
    }
  });

  // Focus input when terminal is clicked
  document.querySelector('.hero-terminal').addEventListener('click', () => {
    terminalInput.focus();
  });
}

function handleCommand(cmd) {
  if (!cmd) return;

  // Add the line to history
  const historyLine = document.createElement('div');
  historyLine.className = 't-line';
  historyLine.innerHTML = `<span class="t-prompt">$</span><span class="t-cmd">${cmd}</span>`;
  terminalInput.parentElement.before(historyLine);

  let response = '';

  switch (cmd) {
    case 'help':
      response = 'Available: ls, whoami, clear, contact, projects, experience';
      break;
    case 'ls':
    case 'projects':
      response = 'Pizza Delivery, Course Platform, Auth API, ShopManager';
      break;
    case 'experience':
      response = 'Software Developer Intern (Gao System Inc. 2023), Junior Software Developer (Micro 1 2024), Freelance (2024-Present)';
      break;
    case 'whoami':
      response = 'Ayomide Akinrefon — Backend Developer';
      break;
    case 'contact':
      response = 'Email: akinrefonayomide10@gmail.com';
      break;
    case 'clear':
      const lines = terminalBody.querySelectorAll('.t-line, .t-out, br');
      lines.forEach(line => {
        if (!line.contains(terminalInput)) line.remove();
      });
      return;
    default:
      response = `Command not found: ${cmd}. Type 'help' for options.`;
  }

  if (response) {
    const out = document.createElement('div');
    out.className = 't-out';
    out.textContent = response;
    terminalInput.parentElement.before(out);
  }

  // Scroll to bottom
  terminalBody.scrollTop = terminalBody.scrollHeight;
}