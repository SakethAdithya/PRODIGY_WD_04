'use strict';

(function initPortfolio() {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  // Render Skills
  const skillsGrid = document.getElementById('skills-grid');
  const filterButtons = document.querySelectorAll('.filter-btn');

  function renderSkills(filter = 'all') {
    if (!skillsGrid) return;
    const filtered =
      filter === 'all'
        ? data.skills
        : data.skills.filter((group) => group.category === filter);

    skillsGrid.innerHTML = filtered
      .map(
        (group) => `
        <article class="card reveal is-visible">
          <h3 class="skill-card-title">
            <span aria-hidden="true">${group.icon}</span>
            <span>${group.title}</span>
          </h3>
          <ul class="skill-list">
            ${group.items.map((item) => `<li class="skill-chip">${item}</li>`).join('')}
          </ul>
        </article>
      `
      )
      .join('');
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      renderSkills(btn.dataset.filter || 'all');
    });
  });

  renderSkills('all');

  // Render Projects
  const projectsGrid = document.getElementById('projects-grid');
  if (projectsGrid) {
    projectsGrid.innerHTML = data.projects
      .map(
        (project) => `
        <article class="card project-card reveal">
          <div>
            <div class="project-header">
              <h3 class="project-title">${project.title}</h3>
              <span class="project-date">${project.date}</span>
            </div>
            <p class="project-summary">${project.summary}</p>
            <ul class="project-highlights">
              ${project.highlights.map((point) => `<li>${point}</li>`).join('')}
            </ul>
          </div>
          <div class="project-footer">
            <div class="tag-group">
              ${project.stack.map((tech) => `<span class="tag">${tech}</span>`).join('')}
            </div>
            <a
              href="${project.githubUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="project-link"
            >
              <span>View on GitHub</span>
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </article>
      `
      )
      .join('');
  }

  // Render Achievements
  const achievementsGrid = document.getElementById('achievements-grid');
  if (achievementsGrid) {
    achievementsGrid.innerHTML = data.achievements
      .map(
        (item) => `
        <article class="card achievement-card reveal">
          <div class="achievement-icon" aria-hidden="true">${item.icon}</div>
          <div>
            <h3>${item.title}</h3>
            <p>${item.description}</p>
            <span class="achievement-badge">${item.badge}</span>
          </div>
        </article>
      `
      )
      .join('');
  }

  // Mobile Menu Toggle
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  function closeMobileMenu() {
    if (!navMenu || !menuToggle) return;
    navMenu.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });
  }

  // Active Nav Link on Scroll (Scroll Spy)
  const sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window && sections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((sec) => navObserver.observe(sec));
  }

  // Scroll Reveal Observer
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  // Copy Email Button
  const copyBtn = document.getElementById('copy-email-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.copy;
      if (!email) return;
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = 'Copied!';
        setTimeout(() => {
          copyBtn.textContent = 'Copy';
        }, 2000);
      } catch {
        copyBtn.textContent = 'Copy failed';
      }
    });
  }

  // Contact Form Handler (opens prefilled mailto + shows confirmation)
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = document.getElementById('sender-name').value.trim();
      const email = document.getElementById('sender-email').value.trim();
      const message = document.getElementById('sender-message').value.trim();

      if (!name || !email || !message) {
        formStatus.style.color = '#f87171';
        formStatus.textContent = 'Please fill in your name, email, and message.';
        return;
      }

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:saketaditya72@gmail.com?subject=${subject}&body=${body}`;

      formStatus.style.color = 'var(--success)';
      formStatus.textContent = 'Opening your email client to send the message!';
      contactForm.reset();
    });
  }

  // Footer Year
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
