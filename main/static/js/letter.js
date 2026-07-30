/* ===================================
   A Little Letter — Premium JavaScript
   =================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* --- Element References --- */
  const headline = document.getElementById('headline');
  const eyebrow = document.getElementById('eyebrow');
  const subtext = document.getElementById('subtext');
  const closing = document.getElementById('closing');
  const actions = document.getElementById('actions');
  const stage = document.getElementById('stage');
  const seal = document.getElementById('seal');
  const btnYes = document.getElementById('btnYes');
  const btnNo = document.getElementById('btnNo');
  const petalsContainer = document.getElementById('petals');
  const sparkleContainer = document.getElementById('sparkles');
  const card = document.querySelector('.card');

  /* --- Recipient Name --- */
  const RECIPIENT_NAME = "";
  if (RECIPIENT_NAME.trim()) {
    headline.textContent = `Do you like me, ${RECIPIENT_NAME}?`;
  }

  /* --- Floating Particles --- */
  function initParticles() {
    const container = document.getElementById('particles');
    if (!container) return;
    const count = 20;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.left = Math.random() * 100 + 'vw';
      p.style.animationDuration = (8 + Math.random() * 14) + 's';
      p.style.animationDelay = (Math.random() * 10) + 's';
      p.style.width = (2 + Math.random() * 3) + 'px';
      p.style.height = p.style.width;
      p.style.background = Math.random() > 0.5
        ? 'rgba(185, 147, 44, 0.5)'
        : 'rgba(201, 138, 147, 0.4)';
      container.appendChild(p);
    }
  }
  initParticles();

  /* --- Hover Detection --- */
  function canHover() {
    return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  }

  /* --- No Button Dodging --- */
  let dodges = 0;
  const maxDodges = 10;
  let isAbsolute = false;
  let hoverInterval = null;

  function stopDodging() {
    if (hoverInterval) {
      clearInterval(hoverInterval);
      hoverInterval = null;
    }
  }

  function dodge() {
    const stageRect = stage.getBoundingClientRect();
    const btnRect = btnNo.getBoundingClientRect();

    if (!isAbsolute) {
      btnNo.style.left = (btnRect.left - stageRect.left) + 'px';
      btnNo.style.top = (btnRect.top - stageRect.top) + 'px';
      btnNo.classList.add('dodging');
      isAbsolute = true;
    }

    const padding = 10;
    const maxX = Math.max(padding, stage.clientWidth - btnRect.width - padding);
    const maxY = Math.max(padding, stage.clientHeight - btnRect.height - padding);
    const x = Math.random() * maxX;
    const y = Math.random() * maxY;
    btnNo.style.left = x + 'px';
    btnNo.style.top = y + 'px';

    // Spawn a sparkle at the old position for flair
    spawnSparkle(
      stageRect.left + parseFloat(btnNo.style.left) + btnRect.width / 2,
      stageRect.top + parseFloat(btnNo.style.top) + btnRect.height / 2
    );
  }

  function startDodging() {
    if (!canHover()) return;
    dodge();
    stopDodging();
    hoverInterval = setInterval(() => {
      if (dodges < maxDodges) {
        dodge();
        dodges++;
      } else {
        stopDodging();
      }
    }, 380);
  }

  btnNo.addEventListener('mouseenter', startDodging);
  btnNo.addEventListener('mouseleave', stopDodging);

  /* --- Text Fade Swap --- */
  function fadeSwap(updateFn) {
    [eyebrow, headline, subtext].forEach(el => el.classList.add('fade-out'));
    setTimeout(() => {
      updateFn();
      [eyebrow, headline, subtext].forEach(el => {
        el.classList.remove('fade-out');
        el.classList.add('fade-in-up');
      });
    }, 400);
  }

  /* --- Petal Spawning --- */
  function spawnPetals(count) {
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'petal';
      const left = Math.random() * 100;
      const duration = 3 + Math.random() * 3;
      const delay = Math.random() * 1.2;
      const isGold = Math.random() > 0.55;
      const size = 8 + Math.random() * 6;

      p.style.left = left + 'vw';
      p.style.width = size + 'px';
      p.style.height = (size * 1.4) + 'px';
      p.style.background = isGold
        ? 'linear-gradient(135deg, var(--gold), var(--gold-light))'
        : 'linear-gradient(135deg, var(--rose), var(--rose-light))';
      p.style.animationDuration = `${duration}s, ${duration / 1.5}s, ${duration / 1.2}s`;
      p.style.animationDelay = `${delay}s, ${delay}s, ${delay}s`;
      p.style.opacity = 0.7 + Math.random() * 0.3;

      petalsContainer.appendChild(p);
      setTimeout(() => p.remove(), (duration + delay) * 1000 + 500);
    }
  }

  /* --- Sparkle Effects --- */
  function spawnSparkle(x, y) {
    if (!sparkleContainer) return;
    const s = document.createElement('div');
    s.className = 'sparkle';
    s.style.left = x + 'px';
    s.style.top = y + 'px';
    const size = 4 + Math.random() * 6;
    s.style.width = size + 'px';
    s.style.height = size + 'px';
    sparkleContainer.appendChild(s);
    setTimeout(() => s.remove(), 900);
  }

  function burstSparkles(centerX, centerY, count) {
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const offX = (Math.random() - 0.5) * 200;
        const offY = (Math.random() - 0.5) * 200;
        spawnSparkle(centerX + offX, centerY + offY);
      }, i * 50);
    }
  }

  /* --- Confetti Burst --- */
  function burstConfetti(count) {
    const colors = [
      'var(--burgundy)', 'var(--rose)', 'var(--gold)',
      'var(--gold-light)', 'var(--rose-light)', 'var(--blush)',
      'var(--lavender)', '#F5C6D6', '#E8C07A', '#C4A8D8'
    ];

    for (let i = 0; i < count; i++) {
      const c = document.createElement('div');
      c.className = 'confetti';
      c.style.left = (30 + Math.random() * 40) + 'vw';
      c.style.top = (20 + Math.random() * 20) + 'vh';
      c.style.background = colors[Math.floor(Math.random() * colors.length)];
      c.style.animationDuration = (2 + Math.random() * 2) + 's';
      c.style.animationDelay = (Math.random() * 0.5) + 's';

      const size = 5 + Math.random() * 8;
      c.style.width = size + 'px';
      c.style.height = (size * (0.5 + Math.random() * 0.8)) + 'px';
      c.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      c.style.transform = `rotate(${Math.random() * 360}deg)`;

      document.body.appendChild(c);
      setTimeout(() => c.remove(), 4500);
    }
  }

  /* --- Yes Button Click --- */
  btnYes.addEventListener('click', () => {
    stopDodging();

    // Crack the seal
    seal.classList.add('cracked');

    // Burst effects
    spawnPetals(35);
    burstConfetti(40);

    const cardRect = card.getBoundingClientRect();
    burstSparkles(
      cardRect.left + cardRect.width / 2,
      cardRect.top + cardRect.height / 3,
      20
    );

    // Card glow
    card.classList.add('success-glow');

    // Swap text
    fadeSwap(() => {
      eyebrow.textContent = '💛 Confirmed';
      headline.textContent = "Ayyeihhh Sana ALL";
      subtext.textContent = 'Thank you for telling me — it means a lot.';
    });

    actions.classList.add('hidden');
    closing.textContent = '— written with a smile now';
    closing.style.color = 'var(--gold)';

    // Continuous gentle petals
    let waves = 0;
    const gentlePetals = setInterval(() => {
      spawnPetals(6);
      waves++;
      if (waves > 5) clearInterval(gentlePetals);
    }, 2000);
  });

  /* --- No Button Click --- */
  btnNo.addEventListener('click', () => {
    stopDodging();

    card.classList.add('reject-glow');

    fadeSwap(() => {
      eyebrow.textContent = 'Noted';
      headline.textContent = 'Thanks for being honest with me.';
      subtext.textContent = 'I appreciate you telling me straight. That matters more than a yes would have.';
    });

    actions.classList.add('hidden');
    closing.textContent = '— no hard feelings, truly';
  });

  /* --- Mouse Trail Sparkles (subtle) --- */
  let lastSparkle = 0;
  document.addEventListener('mousemove', (e) => {
    const now = Date.now();
    if (now - lastSparkle < 150) return;
    lastSparkle = now;

    if (Math.random() > 0.7) {
      spawnSparkle(e.clientX, e.clientY);
    }
  });

  /* --- Ambient Petal Drift --- */
  function ambientPetals() {
    spawnPetals(3);
    setTimeout(ambientPetals, 6000 + Math.random() * 4000);
  }
  setTimeout(ambientPetals, 3000);

});
