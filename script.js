/* =============================================
   MOHAMED RIYAS — CUSTOMER SERVICE PORTFOLIO
   script.js
   ============================================= */

/* ════════════════════════
   1. SPEECH BUBBLE CURSOR
════════════════════════ */
const cursor     = document.getElementById('cursor');
const cursorRing = document.getElementById('cursorRing');

let mx = 0, my = 0;
let rx = 0, ry = 0;

document.addEventListener('mousemove', (e) => {
  mx = e.clientX;
  my = e.clientY;
  cursor.style.left  = mx + 'px';
  cursor.style.top   = my + 'px';
});

function animateRing() {
  rx += (mx - rx) * 0.11;
  ry += (my - ry) * 0.11;
  cursorRing.style.left = rx + 'px';
  cursorRing.style.top  = ry + 'px';
  requestAnimationFrame(animateRing);
}
animateRing();

// Cursor enlarge on hover targets
document.querySelectorAll('a, button, .exp-card, .ac-card, .cert-card, .ci, .ss-b, .ch-item').forEach((el) => {
  el.addEventListener('mouseenter', () => document.body.classList.add('hov'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('hov'));
});

// Hide cursor when leaving window
document.addEventListener('mouseleave', () => {
  cursor.style.opacity = '0';
  cursorRing.style.opacity = '0';
});
document.addEventListener('mouseenter', () => {
  cursor.style.opacity = '1';
  cursorRing.style.opacity = '1';
});


/* ════════════════════════
   2. NAV — SCROLL SHRINK
════════════════════════ */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
});


/* ════════════════════════
   3. HAMBURGER
════════════════════════ */
const burger  = document.getElementById('burger');
const mobMenu = document.getElementById('mobMenu');

burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  mobMenu.classList.toggle('open');
});
document.querySelectorAll('.mob-menu a').forEach((a) => {
  a.addEventListener('click', () => {
    burger.classList.remove('open');
    mobMenu.classList.remove('open');
  });
});


/* ════════════════════════
   4. SMOOTH SCROLL
════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const href = a.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


/* ════════════════════════
   5. SCROLL REVEAL
════════════════════════ */
const revealObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 100);
        revealObs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll('.reveal, .reveal-right').forEach((el) => revealObs.observe(el));


/* ════════════════════════
   6. SKILL BAR ANIMATION
════════════════════════ */
const barObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.sk-fill').forEach((bar, i) => {
          setTimeout(() => {
            bar.style.width = bar.dataset.w + '%';
          }, i * 120);
        });
        barObs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.3 }
);
document.querySelectorAll('.skill-col').forEach((el) => barObs.observe(el));


/* ════════════════════════
   7. LIVE CHAT SIMULATION
════════════════════════ */
(function chatSim() {
  const chatBody = document.getElementById('chatBody');
  if (!chatBody) return;

  const newMsgs = [
    { type: 'them', text: 'My payment failed, can you help?' },
    { type: 'me',   text: "Of course! Let's get that sorted immediately. 🙌" },
    { type: 'them', text: 'You are so helpful, thank you!' },
    { type: 'me',   text: 'Happy to help! Is there anything else? ⭐' },
  ];

  let idx = 0;
  const typingEl = chatBody.querySelector('.chat-typing');

  function addMsg() {
    if (idx >= newMsgs.length) {
      idx = 0; // loop
    }
    const msg = newMsgs[idx++];

    // Show typing indicator
    if (typingEl) typingEl.style.display = 'flex';

    setTimeout(() => {
      if (typingEl) typingEl.style.display = 'none';

      const div = document.createElement('div');
      div.className = `chat-msg ${msg.type}`;
      div.textContent = msg.text;
      div.style.opacity = '0';
      div.style.transform = 'translateY(8px)';
      div.style.transition = 'all 0.3s ease';

      // Insert before typing indicator
      chatBody.insertBefore(div, typingEl);
      requestAnimationFrame(() => {
        div.style.opacity = '1';
        div.style.transform = 'translateY(0)';
      });

      // Keep only last 6 messages
      const msgs = chatBody.querySelectorAll('.chat-msg');
      if (msgs.length > 6) msgs[0].remove();

      chatBody.scrollTop = chatBody.scrollHeight;
    }, 1200);

    setTimeout(addMsg, 4500);
  }

  setTimeout(addMsg, 5000);
})();


/* ════════════════════════
   8. TYPEWRITER HERO STATUS
════════════════════════ */
(function typeStatus() {
  const el     = document.getElementById('heroStatus');
  const texts  = [
    'Available · Manama, Bahrain',
    'Immediate Start · Shift Flexible',
    'Chat · Email · Phone Support',
    'English · Hindi · Tamil · Arabic',
  ];
  let i = 0, ci = 0, del = false;

  function tick() {
    const word = texts[i];
    const cur  = del ? word.slice(0, ci--) : word.slice(0, ci++);
    el.textContent = cur;
    let delay = del ? 40 : 70;
    if (!del && ci > word.length)  { delay = 2200; del = true; }
    else if (del && ci < 0) { del = false; ci = 0; i = (i + 1) % texts.length; delay = 400; }
    setTimeout(tick, delay);
  }
  setTimeout(tick, 1500);
})();


/* ════════════════════════
   9. ACTIVE NAV HIGHLIGHT
════════════════════════ */
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a');

new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        navLinks.forEach((a) => {
          a.style.color = a.getAttribute('href') === `#${e.target.id}` ? 'var(--teal)' : '';
          a.style.background = a.getAttribute('href') === `#${e.target.id}` ? 'var(--teal-lt)' : '';
        });
      }
    });
  },
  { threshold: 0.45 }
).observe.call(
  new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        navLinks.forEach((a) => {
          const isActive = a.getAttribute('href') === `#${e.target.id}`;
          a.style.color = isActive ? 'var(--teal)' : '';
          a.style.background = isActive ? 'var(--teal-lt)' : '';
        });
      }
    });
  }, { threshold: 0.45 }),
  ...sections
);

// Fix: simpler version
const secObs2 = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach((a) => {
          const active = a.getAttribute('href') === `#${id}`;
          a.style.color      = active ? 'var(--teal)' : '';
          a.style.background = active ? 'var(--teal-lt)' : '';
        });
      }
    });
  },
  { threshold: 0.4 }
);
sections.forEach((s) => secObs2.observe(s));


/* ════════════════════════
   10. MARQUEE PAUSE ON HOVER
════════════════════════ */
const mqTrack = document.querySelector('.mq-track');
if (mqTrack) {
  mqTrack.addEventListener('mouseenter', () => mqTrack.style.animationPlayState = 'paused');
  mqTrack.addEventListener('mouseleave', () => mqTrack.style.animationPlayState = 'running');
}


/* ════════════════════════
   11. COUNTER ANIMATION (about cards)
════════════════════════ */
function countUp(el) {
  const raw    = el.textContent.trim();
  const hasPlus = raw.includes('+');
  const num    = parseInt(raw.replace('+',''), 10);
  if (isNaN(num)) return; // skip "First"
  const dur = 1200;
  const start = performance.now();
  (function update(now) {
    const t = Math.min((now - start) / dur, 1);
    const v = Math.floor((1 - Math.pow(1 - t, 3)) * num);
    el.textContent = v + (hasPlus && v >= num ? '+' : '');
    if (t < 1) requestAnimationFrame(update);
    else el.textContent = num + (hasPlus ? '+' : '');
  })(start);
}

new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.acc-val').forEach(countUp);
      }
    });
  },
  { threshold: 0.5 }
).observe(document.querySelector('.about-cards') || document.body);


/* ════════════════════════
   12. SEND BUTTON INTERACTION
════════════════════════ */
const sendBtn = document.querySelector('.send-btn');
const chatInput = document.querySelector('.chat-footer input');
if (sendBtn) {
  sendBtn.addEventListener('click', () => {
    sendBtn.style.transform = 'scale(0.85)';
    setTimeout(() => sendBtn.style.transform = '', 200);
  });
}
