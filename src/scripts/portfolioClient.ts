export type ThemeChoice = 'light' | 'dark' | 'system';

let currentThemeChoice: ThemeChoice = 'system';

function getSystemPrefersDark(): boolean {
  try {
    return Boolean(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  } catch {
    return false;
  }
}

function applyTheme(choice: ThemeChoice, persist = true): void {
  currentThemeChoice = choice;
  const resolved: 'light' | 'dark' =
    choice === 'system' ? (getSystemPrefersDark() ? 'dark' : 'light') : choice;

  document.documentElement.setAttribute('data-theme', resolved);
  document.documentElement.setAttribute('data-theme-setting', choice);

  if (persist) {
    try {
      localStorage.setItem('bhavishya-theme', choice);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }

  document.querySelectorAll('[data-theme-choice]').forEach((btn) => {
    const btnChoice = btn.getAttribute('data-theme-choice');
    btn.setAttribute('aria-pressed', String(btnChoice === choice));
  });
}

function initTheme(): void {
  let saved: ThemeChoice = 'system';
  try {
    const raw = localStorage.getItem('bhavishya-theme');
    if (raw === 'light' || raw === 'dark' || raw === 'system') {
      saved = raw;
    }
  } catch {
    // Default to system preference
  }
  applyTheme(saved, false);

  try {
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    if (mql && mql.addEventListener) {
      mql.addEventListener('change', () => {
        if (currentThemeChoice === 'system') {
          applyTheme('system', false);
        }
      });
    }
  } catch {
    // Ignore media listener errors
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();

  document.querySelectorAll('[data-theme-choice]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const choice = (btn.getAttribute('data-theme-choice') || 'system') as ThemeChoice;
      applyTheme(choice, true);
    });
  });

  const mobileBtn = document.getElementById('btn-mobile-menu');
  const mobileDrawer = document.getElementById('mobile-nav-drawer');
  if (mobileBtn && mobileDrawer) {
    const closeDrawer = () => {
      mobileDrawer.classList.add('hidden');
      mobileDrawer.setAttribute('aria-hidden', 'true');
      mobileBtn.setAttribute('aria-expanded', 'false');
    };

    mobileBtn.addEventListener('click', () => {
      const isHidden = mobileDrawer.classList.toggle('hidden');
      mobileDrawer.setAttribute('aria-hidden', String(isHidden));
      mobileBtn.setAttribute('aria-expanded', String(!isHidden));
    });

    document.querySelectorAll('.mobile-drawer-link').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !mobileDrawer.classList.contains('hidden')) {
        closeDrawer();
        mobileBtn.focus();
      }
    });
  }

  // Accessible Evidence Lightbox with Focus Trap & Background Isolation
  const lightbox = document.getElementById('evidence-lightbox');
  const lightboxImg = document.getElementById('lightbox-img') as HTMLImageElement | null;
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const closeLightboxBtn = document.getElementById('btn-close-lightbox') as HTMLButtonElement | null;
  let lastTrigger: HTMLElement | null = null;

  if (lightbox && lightboxImg && lightboxTitle && lightboxCaption) {
    const backgroundLandmarks = Array.from(
      document.querySelectorAll<HTMLElement>('body > header, body > main, body > footer, body > a.skip-link')
    );

    const getFocusableElements = (container: HTMLElement): HTMLElement[] => {
      const selector =
        'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
      return Array.from(container.querySelectorAll<HTMLElement>(selector)).filter(
        (el) => !el.hasAttribute('disabled') && el.getAttribute('aria-hidden') !== 'true' && el.offsetParent !== null
      );
    };

    const setBackgroundHidden = (hidden: boolean) => {
      backgroundLandmarks.forEach((el) => {
        if (hidden) {
          el.setAttribute('aria-hidden', 'true');
          el.setAttribute('inert', '');
        } else {
          el.removeAttribute('aria-hidden');
          el.removeAttribute('inert');
        }
      });
    };

    const closeLightbox = () => {
      if (lightbox.classList.contains('hidden')) return;
      lightbox.classList.add('hidden');
      lightbox.setAttribute('aria-hidden', 'true');
      lightboxImg.removeAttribute('src');
      lightboxImg.alt = '';
      setBackgroundHidden(false);
      document.body.style.overflow = '';
      if (lastTrigger) {
        lastTrigger.focus();
        lastTrigger = null;
      }
    };

    document.querySelectorAll<HTMLElement>('[data-lightbox-src]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const src = trigger.getAttribute('data-lightbox-src') || '';
        const alt = trigger.getAttribute('data-lightbox-alt') || '';
        const title = trigger.getAttribute('data-lightbox-title') || '';
        const caption = trigger.getAttribute('data-lightbox-caption') || '';
        if (!src) return;

        lastTrigger = trigger;
        lightboxImg.src = src;
        lightboxImg.alt = alt;
        lightboxTitle.textContent = title;
        lightboxCaption.textContent = caption;
        lightbox.classList.remove('hidden');
        lightbox.setAttribute('aria-hidden', 'false');
        setBackgroundHidden(true);
        document.body.style.overflow = 'hidden';

        if (closeLightboxBtn) {
          closeLightboxBtn.focus();
        } else {
          const focusables = getFocusableElements(lightbox);
          focusables[0]?.focus();
        }
      });
    });

    closeLightboxBtn?.addEventListener('click', closeLightbox);

    lightbox.addEventListener('click', (e: MouseEvent) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', (e: KeyboardEvent) => {
      if (lightbox.classList.contains('hidden')) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
        return;
      }

      if (e.key === 'Tab') {
        const focusables = getFocusableElements(lightbox);
        if (focusables.length === 0) {
          e.preventDefault();
          return;
        }
        if (focusables.length === 1) {
          e.preventDefault();
          focusables[0].focus();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (e.shiftKey) {
          if (!active || active === first || !lightbox.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (!active || active === last || !lightbox.contains(active)) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    });
  }
});
