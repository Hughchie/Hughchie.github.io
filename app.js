/* ==========================================================================
   HUGH BENEDICT ABANTE — EDITORIAL ARCHITECTURAL PORTFOLIO ENGINE
   5-Tab Navigation, Filter Sub-Tabs, Telemetry Canvas, Ctrl+K, Modals & CV
   ========================================================================== */

(() => {
  'use strict';

  const TABS = [
    { id: 'overview', num: '01', label: 'Intro', meta: 'Hero, Approach & 4 Main Subjects' },
    { id: 'experience', num: '02', label: 'Experience', meta: 'BU Institute of CpE & Accelerate' },
    { id: 'projects', num: '03', label: 'Projects', meta: 'NASA Space Apps & Java Swing OS' },
    { id: 'credentials', num: '04', label: 'Credentials', meta: 'Bicol Univ., TESDA, Cisco & 7 Skills' },
    { id: 'contact', num: '05', label: 'About & Contact', meta: 'Profile Bio, Principles & Email' }
  ];

  const PROJECT_STUDIES = {
    mayon: {
      kicker: 'NASA SPACE APPS 2026 · GLOBAL NOMINEE',
      title: 'Mayon Radar Watch',
      html: `
        <p>
          Created with <strong>Team Angkol Claude</strong> for the 2026 NASA Space Apps Challenge (Legazpi City),
          <strong>Mayon Radar Watch</strong> turns NASA–ISRO NISAR satellite radar data into accessible disaster-readiness insight for Albay communities.
        </p>
        <div class="modal-spec-grid">
          <div class="modal-spec-box">
            <span class="eyebrow">ROLE</span>
            <strong>Product Designer &amp; UX Researcher</strong>
          </div>
          <div class="modal-spec-box">
            <span class="eyebrow eyebrow-cyan">DATA SOURCE</span>
            <strong>NASA–ISRO NISAR SAR Telemetry</strong>
          </div>
        </div>
        <p>
          <strong>Community Impact:</strong> After volcanic eruptions, fresh ash and rock settle in Mayon's river channels, creating lahar hazards during heavy rainfall. Our interface translates radar shifts into plain-language guidance residents can read and act on immediately.
        </p>
        <div class="honors-panel">
          <div class="honor-item"><i class="dot-amber"></i><span>Global Nominee (Global Judging 2026)</span></div>
          <div class="honor-item"><i class="dot-amber"></i><span>Challenge Winner · "Dancing with the SARs"</span></div>
          <div class="honor-item"><i class="dot-amber"></i><span>2nd Runner Up · Legazpi City</span></div>
          <div class="honor-item"><i class="dot-amber"></i><span>Best Local Disaster Insight</span></div>
        </div>
        <div style="margin-top:4px;">
          <a href="https://bontojamesrod.github.io/Mayon-Radar-Watch/" target="_blank" rel="noopener noreferrer" class="btn-cyan">
            <span>Open live web app</span>
            <span class="arrow-ne" aria-hidden="true">↗</span>
          </a>
        </div>
      `
    },
    cowork: {
      kicker: 'ACCELERATE INTEGRATED SOLUTIONS INC. · PROJECT LEAD',
      title: 'Co-Working Space Booking & Wi-Fi Access Management System',
      html: `
        <p>
          Developed during my Full-Stack Developer Internship at <strong>Accelerate Integrated Solutions Inc.</strong>,
          this Java Swing desktop system consolidates bookings, client records, room allocation, and temporary Wi-Fi access management into one unified application.
        </p>
        <div class="modal-spec-grid">
          <div class="modal-spec-box">
            <span class="eyebrow eyebrow-cyan">ROLE</span>
            <strong>Project Lead (4-Intern Team)</strong>
          </div>
          <div class="modal-spec-box">
            <span class="eyebrow eyebrow-teal">STACK</span>
            <strong>Java · Java Swing · JDBC · SQL</strong>
          </div>
        </div>
        <div class="modal-code-panel">
          <div class="modal-code-head">cowork_os / architecture overview</div>
          <pre>1  // Shared core foundations built for 4-intern integration
2  AuthSession   -> Staff login &amp; role state guard
3  CardLayout    -> Modular sidebar switching (Bookings, Clients, Rooms, Wi-Fi)
4  DatabasePool  -> Shared JDBC / SQL connection layer across all 4 panels</pre>
        </div>
        <ul class="editorial-bullets">
          <li><strong>Core Foundations:</strong> Engineered staff login and session management, modular sidebar navigation with <code class="mono-inline">CardLayout</code>, shared <code class="mono-inline">JDBC</code>/<code class="mono-inline">SQL</code> database connectivity, and unified UI styling.</li>
          <li><strong>Team Delivery &amp; Integration:</strong> Delegated modules across 4 interns and handled end-to-end integration of every teammate's UI panel into one cohesive build.</li>
          <li><strong>Stakeholder Delivery:</strong> Presented the completed application to Accelerate Integrated Solutions.</li>
        </ul>
      `
    }
  };

  /* ------------------------------------------------------------------------
     1. REFINED ATMOSPHERIC TELEMETRY CANVAS (SUBTLE CONSTELLATION & ARCS)
  ------------------------------------------------------------------------ */
  function initTelemetryCanvas() {
    const canvas = document.getElementById('telemetry-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let pointer = { x: -9999, y: -9999, nx: 0, ny: 0 };
    let smoothPointer = { nx: 0, ny: 0 };
    let particles = [];
    const startTime = performance.now();

    function createParticles() {
      const count = Math.min(Math.max(Math.floor((width * height) / 36000), 18), 46);
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        r: Math.random() * 1.4 + 0.7,
        teal: Math.random() < 0.28
      }));
    }

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles();
      if (prefersReducedMotion) drawFrame(0);
    }

    function drawTelemetryGrid(t) {
      const spacing = width < 768 ? 58 : 78;
      const offsetX = smoothPointer.nx * -12;
      const offsetY = smoothPointer.ny * -10;

      ctx.save();
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(148, 197, 255, 0.032)';

      for (let x = (offsetX % spacing) - spacing; x < width + spacing; x += spacing) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      for (let y = (offsetY % spacing) - spacing; y < height + spacing; y += spacing) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Delicate orbital SAR arcs centered softly behind hero
      const cx = width * 0.5 + smoothPointer.nx * -18;
      const cy = height * 0.44 + smoothPointer.ny * -14;
      const baseRadius = Math.min(width, height) * 0.24;
      [0.75, 1.25, 1.75].forEach((mult, idx) => {
        ctx.beginPath();
        ctx.setLineDash(idx === 1 ? [4, 9] : []);
        ctx.strokeStyle = `rgba(56, 189, 248, ${0.065 - idx * 0.016})`;
        ctx.arc(cx, cy, baseRadius * mult, 0, Math.PI * 2);
        ctx.stroke();
      });

      ctx.setLineDash([]);
      const angle = t * 0.00014;
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(45, 212, 191, 0.16)';
      ctx.lineWidth = 1.2;
      ctx.arc(cx, cy, baseRadius * 1.25, angle, angle + 0.65);
      ctx.stroke();
      ctx.restore();
    }

    function drawParticles() {
      const linkDist = 148;
      const mouseDist = 180;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
          if (p.y < -12) p.y = height + 12;
          if (p.y > height + 12) p.y = -12;
        }

        ctx.beginPath();
        ctx.fillStyle = p.teal ? 'rgba(45, 212, 191, 0.36)' : 'rgba(125, 211, 252, 0.34)';
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < linkDist * linkDist) {
            const alpha = (1 - Math.sqrt(distSq) / linkDist) * 0.1;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(56, 189, 248, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        const mdx = p.x - pointer.x;
        const mdy = p.y - pointer.y;
        const mDistSq = mdx * mdx + mdy * mdy;
        if (mDistSq < mouseDist * mouseDist) {
          const alpha = (1 - Math.sqrt(mDistSq) / mouseDist) * 0.22;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(45, 212, 191, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.85;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }
    }

    function drawFrame(now) {
      const elapsed = now - startTime;
      smoothPointer.nx += (pointer.nx - smoothPointer.nx) * 0.05;
      smoothPointer.ny += (pointer.ny - smoothPointer.ny) * 0.05;
      ctx.clearRect(0, 0, width, height);
      drawTelemetryGrid(elapsed);
      drawParticles();
      if (!prefersReducedMotion) requestAnimationFrame(drawFrame);
    }

    window.addEventListener('pointermove', (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.nx = (e.clientX / Math.max(width, 1)) * 2 - 1;
      pointer.ny = (e.clientY / Math.max(height, 1)) * 2 - 1;
    }, { passive: true });

    window.addEventListener('resize', resize, { passive: true });
    resize();
    if (!prefersReducedMotion) requestAnimationFrame(drawFrame);
  }

  /* ------------------------------------------------------------------------
     2. PRIMARY 5-TAB CONTROLLER & SUB-TAB FILTER ENGINE
  ------------------------------------------------------------------------ */
  let activeTabId = 'overview';

  const primaryTabsNav = document.getElementById('primary-tabs');
  const tabPill = document.getElementById('tab-pill-indicator');
  const tabButtons = Array.from(document.querySelectorAll('#primary-tabs .nav-pill-btn'));
  const mobileTabButtons = Array.from(document.querySelectorAll('.mobile-nav-item[data-tab-trigger]'));
  const tabPanels = Array.from(document.querySelectorAll('.tab-panel'));

  function positionTabPill(activeBtn) {
    if (!tabPill || !primaryTabsNav || !activeBtn) return;
    if (window.getComputedStyle(primaryTabsNav).display === 'none') return;
    const navRect = primaryTabsNav.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    tabPill.style.width = `${btnRect.width}px`;
    tabPill.style.transform = `translateX(${btnRect.left - navRect.left - 7}px)`;
  }

  function staggerItems(scope) {
    if (!scope || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const items = Array.from(scope.querySelectorAll('.reveal-item')).filter((el) => el.getClientRects().length > 0);
    items.forEach((item, i) => {
      item.classList.remove('is-entering');
      item.style.setProperty('--i', String(Math.min(i, 8)));
      void item.offsetWidth;
      item.classList.add('is-entering');
      item.addEventListener('animationend', () => item.classList.remove('is-entering'), { once: true });
    });
  }

  function activateSubtab(groupName, subtabValue, animate = false) {
    const bar = document.querySelector(`[data-subtab-group="${groupName}"]`);
    const container = document.querySelector(`[data-subtab-content="${groupName}"]`);
    if (!bar || !container) return;

    const buttons = Array.from(bar.querySelectorAll('.filter-btn'));
    const targetValue = buttons.some((b) => b.dataset.subtab === subtabValue) ? subtabValue : 'all';

    buttons.forEach((btn) => {
      const match = btn.dataset.subtab === targetValue;
      btn.classList.toggle('is-active', match);
      btn.setAttribute('aria-selected', String(match));
    });

    const items = Array.from(container.querySelectorAll('[data-item-group]'));
    items.forEach((item) => {
      const match = targetValue === 'all' || item.dataset.itemGroup === targetValue;
      item.classList.toggle('is-subtab-hidden', !match);
    });

    if (container.classList.contains('projects-grid') || container.classList.contains('contact-layout')) {
      const visibleCount = items.filter((it) => !it.classList.contains('is-subtab-hidden')).length;
      container.style.gridTemplateColumns = visibleCount === 1 ? 'minmax(0, 1fr)' : '';
    }

    if (animate) staggerItems(container);
  }

  function switchTab(tabId, options = { subtab: null, updateHash: true, scrollTop: true }) {
    const valid = TABS.find((t) => t.id === tabId) || TABS[0];
    activeTabId = valid.id;

    let activeBtn = null;
    tabButtons.forEach((btn) => {
      const match = btn.dataset.tab === valid.id;
      btn.classList.toggle('is-active', match);
      btn.setAttribute('aria-selected', String(match));
      if (match) activeBtn = btn;
    });
    positionTabPill(activeBtn);

    mobileTabButtons.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.tabTrigger === valid.id);
    });

    tabPanels.forEach((panel) => {
      panel.classList.toggle('is-active', panel.dataset.panel === valid.id);
    });

    if (options.subtab) {
      activateSubtab(valid.id, options.subtab);
    }

    staggerItems(tabPanels.find((p) => p.dataset.panel === valid.id));

    if (options.updateHash && history.replaceState) {
      history.replaceState(null, '', `#${valid.id}`);
    }

    if (options.scrollTop) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }

  function initTabs() {
    tabButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        switchTab(btn.dataset.tab, { subtab: 'all', updateHash: true, scrollTop: true });
      });
    });

    document.querySelectorAll('[data-tab-trigger]').forEach((el) => {
      el.addEventListener('click', () => {
        const targetTab = el.dataset.tabTrigger;
        const targetSubtab = el.dataset.subtabTarget || 'all';
        closeMobileDrawer();
        switchTab(targetTab, { subtab: targetSubtab, updateHash: true, scrollTop: true });
      });
    });

    document.querySelectorAll('[data-subtab-group]').forEach((bar) => {
      const groupName = bar.dataset.subtabGroup;
      bar.querySelectorAll('.filter-btn').forEach((btn) => {
        btn.addEventListener('click', () => activateSubtab(groupName, btn.dataset.subtab, true));
      });
    });

    window.addEventListener('resize', () => {
      const activeBtn = tabButtons.find((b) => b.dataset.tab === activeTabId);
      positionTabPill(activeBtn);
    }, { passive: true });

    const hash = window.location.hash.replace('#', '');
    const initialTab = TABS.some((t) => t.id === hash) ? hash : 'overview';
    switchTab(initialTab, { subtab: null, updateHash: false, scrollTop: false });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        const activeBtn = tabButtons.find((b) => b.dataset.tab === activeTabId);
        positionTabPill(activeBtn);
      });
    }
  }

  /* ------------------------------------------------------------------------
     3. MOBILE DRAWER
  ------------------------------------------------------------------------ */
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');

  function openMobileDrawer() {
    mobileDrawer?.classList.add('is-open');
    mobileDrawer?.setAttribute('aria-hidden', 'false');
    mobileMenuBtn?.setAttribute('aria-expanded', 'true');
  }

  function closeMobileDrawer() {
    mobileDrawer?.classList.remove('is-open');
    mobileDrawer?.setAttribute('aria-hidden', 'true');
    mobileMenuBtn?.setAttribute('aria-expanded', 'false');
  }

  function initMobileDrawer() {
    mobileMenuBtn?.addEventListener('click', openMobileDrawer);
    document.getElementById('mobile-drawer-close')?.addEventListener('click', closeMobileDrawer);
    document.getElementById('mobile-drawer-backdrop')?.addEventListener('click', closeMobileDrawer);
  }

  /* ------------------------------------------------------------------------
     4. PRINT / SAVE-AS-PDF CV UTILITY
  ------------------------------------------------------------------------ */
  function triggerPrintCV() {
    closeMobileDrawer();
    closeCmdModal();
    closeProjectModal();
    showToast('Opening Print / Save as PDF CV view...');
    setTimeout(() => window.print(), 140);
  }

  function initPrintButtons() {
    ['header-print-btn', 'mobile-header-print-btn', 'hero-print-btn', 'mobile-print-btn', 'footer-print-btn'].forEach((id) => {
      document.getElementById(id)?.addEventListener('click', triggerPrintCV);
    });
  }

  /* ------------------------------------------------------------------------
     5. COMMAND PALETTE (CTRL+K)
  ------------------------------------------------------------------------ */
  const cmdModal = document.getElementById('cmd-modal');
  const cmdInput = document.getElementById('cmd-input');
  const cmdResults = document.getElementById('cmd-results');

  const CMD_ITEMS = [
    ...TABS.map((t) => ({
      tag: t.num,
      label: t.label,
      hint: t.meta,
      keywords: `${t.num} ${t.label} ${t.meta}`.toLowerCase(),
      action: () => switchTab(t.id, { subtab: 'all', updateHash: true, scrollTop: true })
    })),
    {
      tag: 'SUB',
      label: 'Student Leadership (BU Institute of CpE)',
      hint: 'Experience',
      keywords: 'leadership academic director cpe challenge bicol university',
      action: () => switchTab('experience', { subtab: 'leadership', updateHash: true, scrollTop: true })
    },
    {
      tag: 'SUB',
      label: 'Education — Bicol University BS CpE',
      hint: 'Credentials',
      keywords: 'education bicol university bs computer engineering degree',
      action: () => switchTab('credentials', { subtab: 'education', updateHash: true, scrollTop: true })
    },
    {
      tag: 'SUB',
      label: 'Honors & Awards — SM Foundation & NASA',
      hint: 'Credentials',
      keywords: 'honors awards sm foundation college scholar nasa space apps global nominee',
      action: () => switchTab('credentials', { subtab: 'honors', updateHash: true, scrollTop: true })
    },
    {
      tag: 'SUB',
      label: 'Certifications — TESDA & Cisco',
      hint: 'Credentials',
      keywords: 'certifications tesda java nc iii 360 hours cisco python credly',
      action: () => switchTab('credentials', { subtab: 'certifications', updateHash: true, scrollTop: true })
    },
    {
      tag: 'PDF',
      label: 'Print / Save Complete CV as PDF',
      hint: 'Formatted A4 CV',
      keywords: 'print pdf cv resume download save export',
      action: triggerPrintCV
    },
    {
      tag: 'APP',
      label: 'Launch Mayon Radar Watch',
      hint: 'NASA Space Apps 2026',
      keywords: 'mayon radar watch nasa space apps nisar live demo',
      action: () => window.open('https://bontojamesrod.github.io/Mayon-Radar-Watch/', '_blank', 'noopener,noreferrer')
    },
    {
      tag: 'GIT',
      label: 'Open GitHub Profile (Hughchie)',
      hint: 'github.com/Hughchie',
      keywords: 'github hughchie code repositories profile',
      action: () => window.open('https://github.com/Hughchie', '_blank', 'noopener,noreferrer')
    },
    {
      tag: 'MAIL',
      label: 'Copy Email Address',
      hint: 'abantehughcshsb@gmail.com',
      keywords: 'email copy contact address',
      action: () => copyEmail('abantehughcshsb@gmail.com')
    }
  ];

  let cmdSelectedIdx = 0;
  let cmdFiltered = [...CMD_ITEMS];

  function renderCmdResults() {
    if (!cmdResults) return;
    cmdResults.innerHTML = '';
    if (cmdFiltered.length === 0) {
      cmdResults.innerHTML = '<div style="padding:16px;text-align:center;color:var(--ink-muted);font-family:var(--font-mono);font-size:0.78rem;">No matching section or action.</div>';
      return;
    }
    cmdFiltered.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `cmd-item${idx === cmdSelectedIdx ? ' is-selected' : ''}`;
      btn.innerHTML = `
        <span class="cmd-item-left">
          <span class="cmd-item-tag">${item.tag}</span>
          <span>${item.label}</span>
        </span>
        <span class="cmd-item-hint">${item.hint}</span>
      `;
      btn.addEventListener('click', () => {
        closeCmdModal();
        item.action();
      });
      cmdResults.appendChild(btn);
    });
  }

  function openCmdModal() {
    if (!cmdModal) return;
    cmdModal.classList.add('is-open');
    cmdModal.setAttribute('aria-hidden', 'false');
    cmdFiltered = [...CMD_ITEMS];
    cmdSelectedIdx = 0;
    if (cmdInput) {
      cmdInput.value = '';
      setTimeout(() => cmdInput.focus(), 40);
    }
    renderCmdResults();
  }

  function closeCmdModal() {
    cmdModal?.classList.remove('is-open');
    cmdModal?.setAttribute('aria-hidden', 'true');
  }

  function initCommandPalette() {
    document.getElementById('cmd-open-btn')?.addEventListener('click', openCmdModal);
    document.getElementById('mobile-cmd-open-btn')?.addEventListener('click', openCmdModal);
    cmdModal?.addEventListener('click', (e) => { if (e.target === cmdModal) closeCmdModal(); });

    cmdInput?.addEventListener('input', () => {
      const q = cmdInput.value.trim().toLowerCase();
      cmdFiltered = q ? CMD_ITEMS.filter((it) => it.keywords.includes(q)) : [...CMD_ITEMS];
      cmdSelectedIdx = 0;
      renderCmdResults();
    });

    cmdInput?.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        cmdSelectedIdx = (cmdSelectedIdx + 1) % Math.max(cmdFiltered.length, 1);
        renderCmdResults();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        cmdSelectedIdx = (cmdSelectedIdx - 1 + Math.max(cmdFiltered.length, 1)) % Math.max(cmdFiltered.length, 1);
        renderCmdResults();
      } else if (e.key === 'Enter' && cmdFiltered[cmdSelectedIdx]) {
        e.preventDefault();
        const item = cmdFiltered[cmdSelectedIdx];
        closeCmdModal();
        item.action();
      }
    });

    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (cmdModal?.classList.contains('is-open')) closeCmdModal();
        else openCmdModal();
      } else if (e.key === 'Escape') {
        closeCmdModal();
        closeProjectModal();
        closeMobileDrawer();
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. CASE STUDY MODAL, CLOCK, COPY EMAIL, FORM & BACK TO TOP
  ------------------------------------------------------------------------ */
  const projectModal = document.getElementById('project-modal');
  const projectModalKicker = document.getElementById('project-modal-kicker');
  const projectModalTitle = document.getElementById('project-modal-title');
  const projectModalBody = document.getElementById('project-modal-body');

  function openProjectModal(key) {
    const study = PROJECT_STUDIES[key];
    if (!study || !projectModal) return;
    if (projectModalKicker) projectModalKicker.textContent = study.kicker;
    if (projectModalTitle) projectModalTitle.textContent = study.title;
    if (projectModalBody) projectModalBody.innerHTML = study.html;
    projectModal.classList.add('is-open');
    projectModal.setAttribute('aria-hidden', 'false');
  }

  function closeProjectModal() {
    projectModal?.classList.remove('is-open');
    projectModal?.setAttribute('aria-hidden', 'true');
  }

  function initProjectModals() {
    document.querySelectorAll('[data-project-modal]').forEach((btn) => {
      btn.addEventListener('click', () => openProjectModal(btn.dataset.projectModal));
    });
    document.getElementById('project-modal-close')?.addEventListener('click', closeProjectModal);
    projectModal?.addEventListener('click', (e) => { if (e.target === projectModal) closeProjectModal(); });
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2500);
  }

  function copyEmail(email) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(
        () => showToast(`Copied ${email}`),
        () => fallbackCopy(email)
      );
    } else {
      fallbackCopy(email);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(`Copied ${text}`);
    } catch (_) {
      showToast(text);
    }
    document.body.removeChild(ta);
  }

  function initLiveBicolClock() {
    const el = document.getElementById('live-bicol-clock');
    if (!el) return;
    const update = () => {
      try {
        el.textContent = `${new Intl.DateTimeFormat('en-PH', {
          timeZone: 'Asia/Manila',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false
        }).format(new Date())} PHT`;
      } catch (_) {
        el.textContent = 'UTC+08:00 PHT';
      }
    };
    update();
    setInterval(update, 1000);
  }

  function initContactActions() {
    document.getElementById('copy-email-btn')?.addEventListener('click', (e) => {
      copyEmail(e.currentTarget.dataset.email || 'abantehughcshsb@gmail.com');
    });

    document.getElementById('back-to-top-btn')?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    document.getElementById('quick-contact-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('sender-name')?.value.trim() || '';
      const subject = document.getElementById('sender-topic')?.value.trim() || 'Portfolio Inquiry';
      const message = document.getElementById('sender-message')?.value.trim() || '';
      const body = `Hi Hugh,\n\n${message}\n\n— ${name}`;
      window.location.href = `mailto:abantehughcshsb@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      showToast('Opening your email client...');
    });
  }

  /* ------------------------------------------------------------------------
     BOOTSTRAP
  ------------------------------------------------------------------------ */
  initTelemetryCanvas();
  initTabs();
  initMobileDrawer();
  initPrintButtons();
  initCommandPalette();
  initProjectModals();
  initLiveBicolClock();
  initContactActions();
})();
