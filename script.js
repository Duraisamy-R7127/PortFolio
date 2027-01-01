/* =========================================================
   PORTFOLIO INTERACTIONS (Vanilla JavaScript - Premium)
   - Scroll progress bar & floating pill header state
   - Pointer spotlight & per-card radial hover glow
   - Dark / Light theme toggle with localStorage persistence
   - Mobile menu toggle with body scroll lock
   - Active navbar link highlight via IntersectionObserver
   - Project category filtering with live count
   - Project Quick-View <dialog> modal
   - Quick Command Palette (Ctrl+K / Cmd+K)
   - Scroll reveal animations
   - Copy email button + toast feedback
   - Contact form inline validation & mailto: launcher
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const header = document.querySelector('.site-header');
  const scrollProgress = document.getElementById('scroll-progress');
  const spotlight = document.getElementById('cursor-spotlight');
  const themeToggle = document.getElementById('theme-toggle');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  const navLinks = document.querySelectorAll('.nav-link');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectsGrid = document.getElementById('projects-grid');
  const projectCards = document.querySelectorAll('.project-card');
  const projectsCount = document.getElementById('projects-count');
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const toastEl = document.getElementById('toast');
  const currentYearEl = document.getElementById('current-year');

  // Modals
  const projectModal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalCategory = document.getElementById('modal-category');
  const modalImage = document.getElementById('modal-image');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalTags = document.getElementById('modal-tags');
  const modalLinks = document.getElementById('modal-links');

  const cmdTrigger = document.getElementById('cmd-trigger');
  const cmdDialog = document.getElementById('cmd-dialog');
  const cmdInput = document.getElementById('cmd-input');
  const cmdItems = document.querySelectorAll('.cmd-item');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
  let toastTimer = null;

  const showToast = (message) => {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  };

  // 1. Set current footer year
  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Scroll progress bar & floating header state
  const updateScrollUI = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

    if (scrollProgress) {
      scrollProgress.style.transform = `scaleX(${progress})`;
    }
    if (header) {
      header.classList.toggle('is-scrolled', scrollTop > 24);
    }
  };

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  // 3. Pointer spotlight & per-card radial hover glow
  if (!prefersReducedMotion && hasFinePointer) {
    if (spotlight) {
      document.addEventListener('pointermove', (event) => {
        spotlight.style.setProperty('--mouse-x', `${event.clientX}px`);
        spotlight.style.setProperty('--mouse-y', `${event.clientY}px`);
        spotlight.classList.add('is-active');
      }, { passive: true });

      document.addEventListener('pointerleave', () => {
        spotlight.classList.remove('is-active');
      });
    }

    document.querySelectorAll('.glass-card').forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--card-x', `${event.clientX - rect.left}px`);
        card.style.setProperty('--card-y', `${event.clientY - rect.top}px`);
      }, { passive: true });
    });
  }

  // 4. Theme Toggle (Default: dark)
  const THEME_KEY = 'portfolio-theme';
  const applyTheme = (theme) => {
    root.setAttribute('data-theme', theme);
    if (themeToggle) {
      const isLight = theme === 'light';
      themeToggle.setAttribute('aria-pressed', String(isLight));
      themeToggle.setAttribute(
        'aria-label',
        isLight ? 'Switch to dark mode' : 'Switch to light mode'
      );
    }
  };

  const savedTheme = localStorage.getItem(THEME_KEY);
  applyTheme(savedTheme === 'light' ? 'light' : 'dark');

  const toggleTheme = () => {
    const nextTheme = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    applyTheme(nextTheme);
    localStorage.setItem(THEME_KEY, nextTheme);
  };

  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }

  // 5. Mobile Navigation Drawer
  const setMobileMenuOpen = (isOpen) => {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    mobileMenu.hidden = !isOpen;
    document.body.classList.toggle('menu-open', isOpen);
  };

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const isCurrentlyOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMobileMenuOpen(!isCurrentlyOpen);
    });

    mobileNavLinks.forEach((link) => {
      link.addEventListener('click', () => setMobileMenuOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !mobileMenu.hidden) {
        setMobileMenuOpen(false);
        menuToggle.focus();
      }
    });
  }

  // 6. Active Navbar Link Highlight on Scroll
  const sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window && sections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = entry.target.getAttribute('id');

          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
          });
          mobileNavLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
          });
        });
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0,
      }
    );

    sections.forEach((section) => navObserver.observe(section));
  }

  // 7. Project Category Filter with live count
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selectedFilter = button.dataset.filter || 'all';
      let visibleCount = 0;

      filterButtons.forEach((btn) => {
        const isActive = btn === button;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
      });

      if (projectsGrid) {
        projectsGrid.classList.toggle('is-filtered', selectedFilter !== 'all');
      }

      projectCards.forEach((card) => {
        const category = card.dataset.category || '';
        const shouldShow = selectedFilter === 'all' || category === selectedFilter;
        card.classList.toggle('is-hidden', !shouldShow);
        if (shouldShow) visibleCount += 1;
      });

      if (projectsCount) {
        projectsCount.textContent = `Showing ${visibleCount} of ${projectCards.length}`;
      }
    });
  });

  // 8. Project Quick-View Modal
  const openProjectModal = (card) => {
    if (!projectModal) return;
    const img = card.querySelector('.project-image');
    const category = card.querySelector('.project-category');
    const title = card.querySelector('.project-title');
    const desc = card.querySelector('.project-desc');
    const tags = card.querySelectorAll('.project-tags li');
    const links = card.querySelectorAll('.project-links a');

    if (modalCategory && category) modalCategory.textContent = category.textContent;
    if (modalTitle && title) modalTitle.textContent = title.textContent;
    if (modalDesc && desc) modalDesc.textContent = desc.textContent;
    if (modalImage && img) {
      modalImage.src = img.getAttribute('src') || '';
      modalImage.alt = img.getAttribute('alt') || '';
    }
    if (modalTags) {
      modalTags.innerHTML = '';
      tags.forEach((tag) => {
        const li = document.createElement('li');
        li.textContent = tag.textContent;
        modalTags.appendChild(li);
      });
    }
    if (modalLinks) {
      modalLinks.innerHTML = '';
      links.forEach((link) => {
        modalLinks.appendChild(link.cloneNode(true));
      });
    }

    projectModal.showModal();
  };

  document.querySelectorAll('.project-preview-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.project-card');
      if (card) openProjectModal(card);
    });
  });

  if (modalClose && projectModal) {
    modalClose.addEventListener('click', () => projectModal.close());
    projectModal.addEventListener('click', (event) => {
      if (event.target === projectModal) projectModal.close();
    });
  }

  // 9. Quick Command Palette (Ctrl+K / Cmd+K)
  const openCommandPalette = () => {
    if (!cmdDialog) return;
    if (cmdInput) cmdInput.value = '';
    cmdItems.forEach((item) => {
      item.hidden = false;
    });
    cmdDialog.showModal();
    if (cmdInput) cmdInput.focus();
  };

  if (cmdTrigger) {
    cmdTrigger.addEventListener('click', openCommandPalette);
  }

  document.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (cmdDialog && cmdDialog.open) {
        cmdDialog.close();
      } else {
        openCommandPalette();
      }
    }
  });

  if (cmdDialog) {
    cmdDialog.addEventListener('click', (event) => {
      if (event.target === cmdDialog) cmdDialog.close();
    });
  }

  if (cmdInput) {
    cmdInput.addEventListener('input', () => {
      const query = cmdInput.value.trim().toLowerCase();
      cmdItems.forEach((item) => {
        const text = (item.textContent || '').toLowerCase();
        item.hidden = !text.includes(query);
      });
    });
  }

  const copyEmail = async () => {
    const emailToCopy = copyEmailBtn ? (copyEmailBtn.dataset.copy || '[YOUR_EMAIL]') : '[YOUR_EMAIL]';
    try {
      await navigator.clipboard.writeText(emailToCopy);
      showToast('Email copied to clipboard');
    } catch {
      showToast(`Copy: ${emailToCopy}`);
    }
  };

  cmdItems.forEach((item) => {
    item.addEventListener('click', () => {
      const action = item.dataset.action;
      const target = item.dataset.target;
      if (cmdDialog) cmdDialog.close();

      if (action === 'scroll' && target) {
        const el = document.querySelector(target);
        if (el) el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      } else if (action === 'theme') {
        toggleTheme();
        showToast(`Switched to ${root.getAttribute('data-theme')} mode`);
      } else if (action === 'copy-email') {
        copyEmail();
      }
    });
  });

  // 10. Scroll Reveal Animation
  const revealElements = document.querySelectorAll('.reveal');
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  // 11. Copy Email Button
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', copyEmail);
  }

  // 12. Contact Form (inline validation + mailto:)
  if (contactForm) {
    const fields = [
      {
        input: document.getElementById('sender-name'),
        error: document.getElementById('error-name'),
        validate: (val) => (val.length > 0 ? '' : 'Please enter your name.'),
      },
      {
        input: document.getElementById('sender-email'),
        error: document.getElementById('error-email'),
        validate: (val) => {
          if (!val) return 'Please enter your email.';
          return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) ? '' : 'Please enter a valid email address.';
        },
      },
      {
        input: document.getElementById('email-subject'),
        error: document.getElementById('error-subject'),
        validate: (val) => (val.length > 0 ? '' : 'Please enter a subject.'),
      },
      {
        input: document.getElementById('email-message'),
        error: document.getElementById('error-message'),
        validate: (val) => (val.length > 0 ? '' : 'Please enter a message.'),
      },
    ];

    fields.forEach(({ input, error, validate }) => {
      if (!input) return;
      input.addEventListener('input', () => {
        const msg = validate(input.value.trim());
        input.setAttribute('aria-invalid', String(Boolean(msg)));
        if (error) error.textContent = msg;
      });
    });

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      let hasError = false;

      fields.forEach(({ input, error, validate }) => {
        if (!input) return;
        const msg = validate(input.value.trim());
        input.setAttribute('aria-invalid', String(Boolean(msg)));
        if (error) error.textContent = msg;
        if (msg) hasError = true;
      });

      if (hasError) {
        if (formStatus) formStatus.textContent = 'Please fix the highlighted fields.';
        return;
      }

      const name = fields[0].input.value.trim();
      const email = fields[1].input.value.trim();
      const subject = fields[2].input.value.trim();
      const message = fields[3].input.value.trim();

      const recipient = contactForm.dataset.recipient || '[YOUR_EMAIL]';
      const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
      const mailtoUrl = `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      if (formStatus) {
        formStatus.textContent = 'Opening your email app...';
      }
      showToast('Opening your email app...');
      window.location.href = mailtoUrl;
    });
  }
});
