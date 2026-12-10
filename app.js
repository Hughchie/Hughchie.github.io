/* ==========================================================================
   HUGH BENEDICT ABANTE (H_abante) — 6-PAGE EDITORIAL PORTFOLIO ENGINE
   6-Tab Routing, Full-Card Case Studies, Proof Lightbox, Ctrl+K & Telemetry
   ========================================================================== */

(() => {
  'use strict';

  const TABS = [
    { id: 'about', num: '01', label: 'About', meta: 'Hero, Story, Principles & Highlights' },
    { id: 'experience', num: '02', label: 'Experience', meta: 'BU CpE & Accelerate Internship' },
    { id: 'projects', num: '03', label: 'Projects', meta: 'CoWorkOS & Mayon Radar Watch' },
    { id: 'credentials', num: '04', label: 'Credentials', meta: 'Bicol Univ., Honors, Certs & Skills' },
    { id: 'contact', num: '05', label: 'Contact', meta: 'Email, LinkedIn, GitHub & Resume' }
  ];

  const PROJECT_STUDIES = {
    cowork: {
      kicker: 'ACCELERATE INTEGRATED SOLUTIONS INC. · PROJECT LEAD',
      title: 'Co-Working Space Booking & Wi-Fi Access Management System (CoWorkOS)',
      html: `
        <p>
          Developed during my Full-Stack Developer Internship (120-hour Supervised Industry Learning) at
          <strong>Accelerate Integrated Solutions Inc.</strong>, this Java Swing desktop console unifies client records,
          room availability, bookings, temporary Wi-Fi access provisioning, and staff role-based access control over a shared SQL/JDBC database layer.
        </p>
        <div class="modal-shots-grid">
          <figure class="modal-shot-card">
            <img src="assets/cowork-rooms.png" alt="CoWorkOS Room Management interface" data-lightbox-src="assets/cowork-rooms.png" data-lightbox-title="CoWorkOS — Room Management" data-lightbox-caption="Room records, availability status, and workspace management built in Java Swing." />
            <figcaption>Room Management Console (click to enlarge)</figcaption>
          </figure>
          <figure class="modal-shot-card">
            <img src="assets/cowork-staff.png" alt="CoWorkOS Staff Account Management interface" data-lightbox-src="assets/cowork-staff.png" data-lightbox-title="CoWorkOS — Staff Account Management" data-lightbox-caption="Role-based staff accounts, authentication, and last-login tracking." />
            <figcaption>Staff Account Management &amp; RBAC (click to enlarge)</figcaption>
          </figure>
        </div>
        <div class="modal-spec-grid">
          <div class="modal-spec-box">
            <span class="eyebrow eyebrow-cyan">ROLE</span>
            <strong>Project Lead (4-Intern Team)</strong>
          </div>
          <div class="modal-spec-box">
            <span class="eyebrow eyebrow-teal">CORE STACK</span>
            <strong>Java · Java Swing · CardLayout · JDBC · SQL</strong>
          </div>
        </div>
        <div class="modal-code-panel">
          <div class="modal-code-head">cowork_os / architecture foundations</div>
          <pre>1  AuthSession   -> Staff login, password validation &amp; role-based access guard
2  CardLayout    -> Modular sidebar switching (Clients, Rooms, Bookings, Wi-Fi, Staff)
3  DatabasePool  -> Shared JDBC / SQL connection layer integrated across all 4 modules</pre>
        </div>
        <ul class="editorial-bullets">
          <li><strong>Foundations Owned:</strong> Engineered staff login/session management, modular <code class="mono-inline">CardLayout</code> navigation, shared <code class="mono-inline">JDBC</code>/<code class="mono-inline">SQL</code> database connectivity, and unified UI styling.</li>
          <li><strong>Team Delivery:</strong> Delegated feature modules across 4 interns, handled end-to-end integration into one build, and presented the completed system to Accelerate Integrated Solutions.</li>
        </ul>
        <div class="modal-actions">
          <button type="button" class="btn-ghost" data-lightbox-src="assets/cert-accelerate-sil.jpg" data-lightbox-title="Accelerate Integrated Solutions — SIL Certificate (120 hrs)" data-lightbox-caption="Certificate of Enterprise Training Completion in Programming (Java) NC III, Aug 14, 2026.">
            <span>View SIL Certificate (120 hrs) ↗</span>
          </button>
        </div>
      `
    },
    mayon: {
      kicker: 'NASA SPACE APPS CHALLENGE 2026 · LEGAZPI CITY (NOV 2026)',
      title: 'Mayon Radar Watch',
      html: `
        <p>
          Built with <strong>Team Angkol Claude</strong> for the 2026 NASA Space Apps Challenge (Legazpi City),
          <strong>Mayon Radar Watch</strong> translates NASA–ISRO NISAR satellite radar passes into an interactive 2D and 3D map
          showing where fresh ash and volcanic material may have settled along Mayon's river channels in plain language.
        </p>
        <div class="modal-shots-grid">
          <figure class="modal-shot-card">
            <img src="assets/mayon-2d.jpg" alt="Mayon Radar Watch 2D satellite view and Mi-isi channel analytics" data-lightbox-src="assets/mayon-2d.jpg" data-lightbox-title="Mayon Radar Watch — 2D Satellite & Channel Analytics" data-lightbox-caption="Mi-isi channel pass timeline and flagged material area in plain-language units." />
            <figcaption>2D Satellite View &amp; Mi-isi Analytics (click to enlarge)</figcaption>
          </figure>
          <figure class="modal-shot-card">
            <img src="assets/mayon-3d.jpg" alt="Mayon Radar Watch 3D satellite terrain view" data-lightbox-src="assets/mayon-3d.jpg" data-lightbox-title="Mayon Radar Watch — 3D Satellite Terrain View" data-lightbox-caption="3D terrain elevation and 6 km Permanent Danger Zone overlay around Mayon Volcano." />
            <figcaption>3D Terrain &amp; Danger-Zone Overlay (click to enlarge)</figcaption>
          </figure>
        </div>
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
        <div class="honors-panel">
          <div class="honor-item"><i class="dot-amber"></i><span>2nd Runner Up · Legazpi City</span></div>
          <div class="honor-item"><i class="dot-amber"></i><span>Challenge Winner · "Dancing with the SARs"</span></div>
          <div class="honor-item"><i class="dot-amber"></i><span>Best Local Disaster Insight</span></div>
          <div class="honor-item"><i class="dot-amber"></i><span>Global Nominee (Global Judging 2026)</span></div>
        </div>
        <div class="modal-actions">
          <a href="https://bontojamesrod.github.io/Mayon-Radar-Watch/" target="_blank" rel="noopener noreferrer" class="btn-cyan">
            <span>Launch live web app</span>
            <span class="arrow-ne" aria-hidden="true">↗</span>
          </a>
          <button type="button" class="btn-ghost" data-lightbox-src="assets/honor-nasa-2nd.jpg" data-lightbox-title="NASA Space Apps 2026 — 2nd Runner Up" data-lightbox-caption="Official award slide for Team Angkol Claude (Mayon Radar Watch), Legazpi City, Nov 14–15, 2026.">
            <span>View award slide ↗</span>
          </button>
        </div>
      `
    }
  };

  /* ------------------------------------------------------------------------
     1. SUBTLE ATMOSPHERIC TELEMETRY CANVAS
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
      const count = Math.min(Math.max(Math.floor((width * height) / 40000), 16), 40);
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.16,
        r: Math.random() * 1.3 + 0.65,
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
      const offsetX = smoothPointer.nx * -10;
      const offsetY = smoothPointer.ny * -8;

      ctx.save();
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(148, 197, 255, 0.028)';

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

      const cx = width * 0.5 + smoothPointer.nx * -16;
      const cy = height * 0.44 + smoothPointer.ny * -12;
      const baseRadius = Math.min(width, height) * 0.24;
      [0.8, 1.3, 1.8].forEach((mult, idx) => {
        ctx.beginPath();
        ctx.setLineDash(idx === 1 ? [4, 9] : []);
        ctx.strokeStyle = `rgba(56, 189, 248, ${0.055 - idx * 0.014})`;
        ctx.arc(cx, cy, baseRadius * mult, 0, Math.PI * 2);
        ctx.stroke();
      });

      ctx.setLineDash([]);
      const angle = t * 0.00014;
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(45, 212, 191, 0.14)';
      ctx.lineWidth = 1.2;
      ctx.arc(cx, cy, baseRadius * 1.3, angle, angle + 0.65);
      ctx.stroke();
      ctx.restore();
    }

    function drawParticles() {
      const linkDist = 142;
      const mouseDist = 175;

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
        ctx.fillStyle = p.teal ? 'rgba(45, 212, 191, 0.34)' : 'rgba(125, 211, 252, 0.32)';
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < linkDist * linkDist) {
            const alpha = (1 - Math.sqrt(distSq) / linkDist) * 0.09;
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
          const alpha = (1 - Math.sqrt(mDistSq) / mouseDist) * 0.2;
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
     2. 6-TAB CONTROLLER
  ------------------------------------------------------------------------ */
  let activeTabId = 'about';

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
      item.style.setProperty('--i', String(Math.min(i, 7)));
      void item.offsetWidth;
      item.classList.add('is-entering');
      item.addEventListener('animationend', () => item.classList.remove('is-entering'), { once: true });
    });
  }

  function switchTab(tabId, options = { updateHash: true, scrollTop: true }) {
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
        switchTab(btn.dataset.tab, { updateHash: true, scrollTop: true });
      });
    });

    document.querySelectorAll('[data-tab-trigger]').forEach((el) => {
      el.addEventListener('click', () => {
        closeMobileDrawer();
        switchTab(el.dataset.tabTrigger, { updateHash: true, scrollTop: true });
      });
    });

    window.addEventListener('resize', () => {
      const activeBtn = tabButtons.find((b) => b.dataset.tab === activeTabId);
      positionTabPill(activeBtn);
    }, { passive: true });

    const hash = window.location.hash.replace('#', '');
    const initialTab = TABS.some((t) => t.id === hash) ? hash : 'about';
    switchTab(initialTab, { updateHash: false, scrollTop: false });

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
     4. DIRECT PDF DOWNLOAD HELPER (FOR CTRL+K)
  ------------------------------------------------------------------------ */
  function downloadResumeFile() {
    const link = document.createElement('a');
    link.href = 'Hugh_Benedict_Abante_Resume.pdf';
    link.download = 'Hugh_Benedict_Abante_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Downloading Hugh_Benedict_Abante_Resume.pdf...');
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
      action: () => switchTab(t.id, { updateHash: true, scrollTop: true })
    })),
    {
      tag: 'PDF',
      label: 'Download Resume (PDF)',
      hint: 'Hugh_Benedict_Abante_Resume.pdf',
      keywords: 'download resume pdf cv save file',
      action: downloadResumeFile
    },
    {
      tag: 'CASE',
      label: 'CoWorkOS — Case Study & Screenshots',
      hint: 'Java Swing · JDBC · SQL',
      keywords: 'cowork coworkos java swing jdbc sql accelerate case study',
      action: () => { switchTab('projects', { updateHash: true, scrollTop: true }); openProjectModal('cowork'); }
    },
    {
      tag: 'CASE',
      label: 'Mayon Radar Watch — Case Study & Live App',
      hint: 'NASA Space Apps 2026',
      keywords: 'mayon radar watch nasa space apps nisar case study live',
      action: () => { switchTab('projects', { updateHash: true, scrollTop: true }); openProjectModal('mayon'); }
    },
    {
      tag: 'CERT',
      label: 'View TESDA Java NC III Certificate (360 hrs)',
      hint: 'Verification Proof',
      keywords: 'tesda java nc iii certificate proof 360 hours',
      action: () => openLightbox('assets/cert-tesda-java.jpg', 'TESDA Programming (Java) NC III — Certificate of Completion', '360-hour TESDA TWSP completion issued Sep 8, 2026 by NRG Info-Tech Institute Inc.')
    },
    {
      tag: 'CERT',
      label: 'View Accelerate SIL Certificate (120 hrs)',
      hint: 'Internship Proof',
      keywords: 'accelerate sil java internship certificate 120 hours proof',
      action: () => openLightbox('assets/cert-accelerate-sil.jpg', 'Supervised Industry Learning — Programming (Java) NC III', '120 training hours completed Jul 22 – Aug 14, 2026 at Accelerate Integrated Solutions Inc.')
    },
    {
      tag: 'HON',
      label: 'View SM Foundation College Scholar Photo',
      hint: 'Academic Merit Scholarship',
      keywords: 'sm foundation scholar honor award photo',
      action: () => openLightbox('assets/honor-sm-scholar.jpg', 'SM Foundation College Scholar', 'Awarded for academic merit under the SM Foundation College Scholarship Program (Aug 2024).')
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
      cmdResults.innerHTML = '<div style="padding:16px;text-align:center;color:var(--ink-muted);font-family:var(--font-mono);font-size:0.78rem;">No matching page or action.</div>';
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
        if (lightboxModal?.classList.contains('is-open')) {
          closeLightbox();
        } else {
          closeCmdModal();
          closeProjectModal();
          closeMobileDrawer();
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. PROJECT CASE STUDY MODAL & VERIFICATION LIGHTBOX
  ------------------------------------------------------------------------ */
  const projectModal = document.getElementById('project-modal');
  const projectModalKicker = document.getElementById('project-modal-kicker');
  const projectModalTitle = document.getElementById('project-modal-title');
  const projectModalBody = document.getElementById('project-modal-body');

  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxOpenRaw = document.getElementById('lightbox-open-raw');

  function openLightbox(src, title, caption) {
    if (!lightboxModal || !lightboxImg || !src) return;
    lightboxImg.src = src;
    lightboxImg.alt = title || 'Verified proof preview';
    if (lightboxTitle) lightboxTitle.textContent = title || 'Visual Proof';
    if (lightboxCaption) lightboxCaption.textContent = caption || '';
    if (lightboxOpenRaw) lightboxOpenRaw.href = src;
    lightboxModal.classList.add('is-open');
    lightboxModal.setAttribute('aria-hidden', 'false');
  }

  function closeLightbox() {
    lightboxModal?.classList.remove('is-open');
    lightboxModal?.setAttribute('aria-hidden', 'true');
  }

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

  function initModalsAndCards() {
    // Direct links inside clickable project cards should navigate without opening modal
    document.querySelectorAll('[data-stop-card-click]').forEach((el) => {
      el.addEventListener('click', (e) => e.stopPropagation());
    });

    // Clickable project cards + trigger buttons
    document.querySelectorAll('[data-project-modal]').forEach((el) => {
      const open = () => openProjectModal(el.dataset.projectModal);
      el.addEventListener('click', open);
      if (el.getAttribute('role') === 'button') {
        el.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            open();
          }
        });
      }
    });

    // Delegated lightbox triggers (handles static buttons, nested spans, and modal images)
    document.addEventListener('click', (e) => {
      const target = e.target instanceof Element ? e.target : null;
      const trigger = target?.closest('[data-lightbox-src]');
      if (!trigger) return;
      e.preventDefault();
      e.stopPropagation();
      openLightbox(
        trigger.dataset.lightboxSrc,
        trigger.dataset.lightboxTitle,
        trigger.dataset.lightboxCaption
      );
    });

    lightboxImg?.addEventListener('error', () => {
      showToast('Image not found — make sure assets/ is copied and pushed.');
    });

    document.getElementById('project-modal-close')?.addEventListener('click', closeProjectModal);
    projectModal?.addEventListener('click', (e) => { if (e.target === projectModal) closeProjectModal(); });

    document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
    lightboxModal?.addEventListener('click', (e) => { if (e.target === lightboxModal) closeLightbox(); });
  }

  /* ------------------------------------------------------------------------
     7. TOAST, CLIPBOARD, CLOCK & CONTACT FORM
  ------------------------------------------------------------------------ */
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
  initCommandPalette();
  initModalsAndCards();
  initLiveBicolClock();
  initContactActions();
})();
