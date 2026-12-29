(() => {
  // 1. Email Copy Button (clean at rest, shows temporary confirmation when clicked)
  const copyNote = document.getElementById('emailCopyNote');
  let noteTimer = null;

  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.getAttribute('data-copy-email') || 'farhanamlaboni@gmail.com';
      const original = btn.dataset.originalLabel || btn.textContent.trim();
      btn.dataset.originalLabel = original;
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const input = document.createElement('input');
        input.value = email;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      btn.textContent = 'Copied ✓';
      if (copyNote) {
        copyNote.textContent = `${email} copied`;
        copyNote.classList.add('is-visible');
        clearTimeout(noteTimer);
        noteTimer = setTimeout(() => {
          copyNote.classList.remove('is-visible');
        }, 2400);
      }
      setTimeout(() => {
        btn.textContent = original;
      }, 2200);
    });
  });

  // 2. WCAG 2.2 AA Click-to-Zoom Lightbox (Centered in-place 2x pan/zoom, focus trap, inert background, zero inline styles)
  const lightbox = document.getElementById('imgLightbox');
  if (lightbox) {
    const lbImg = document.getElementById('lightboxImg');
    const lbClose = document.getElementById('lightboxClose');
    const lbZoom = document.getElementById('lightboxZoom');
    const lbStage = document.getElementById('lightboxStage');
    const bgLandmarks = Array.from(document.querySelectorAll('body > header, body > main, body > footer, body > .skip-link'));
    let lastTrigger = null;
    let isZoomed = false;

    function getFocusable() {
      return [lbZoom, lbClose].filter(Boolean);
    }

    function setZoom(next) {
      isZoomed = next;
      lbImg.classList.toggle('is-zoomed', isZoomed);
      if (lbStage) {
        lbStage.classList.toggle('is-zoomed', isZoomed);
        lbStage.scrollTop = 0;
        lbStage.scrollLeft = 0;
      }
      if (lbZoom) {
        lbZoom.textContent = isZoomed ? 'Reset zoom' : 'Zoom 2x';
        lbZoom.setAttribute('aria-pressed', isZoomed ? 'true' : 'false');
      }
    }

    function openLightbox(src, alt, triggerEl) {
      lastTrigger = triggerEl;
      setZoom(false);
      lbImg.src = src;
      lbImg.alt = alt || 'Zoomed case study visual';
      bgLandmarks.forEach((el) => { el.inert = true; });
      document.body.classList.add('lightbox-open');
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      lbClose.focus();
    }

    function closeLightbox() {
      setZoom(false);
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('lightbox-open');
      bgLandmarks.forEach((el) => { el.inert = false; });
      lbImg.src = '';
      if (lastTrigger) lastTrigger.focus();
    }

    document.querySelectorAll('[data-zoom-src]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openLightbox(
          btn.getAttribute('data-zoom-src'),
          btn.getAttribute('data-zoom-alt'),
          btn
        );
      });
    });

    if (lbZoom) {
      lbZoom.addEventListener('click', () => setZoom(!isZoomed));
    }
    lbImg.addEventListener('click', () => setZoom(!isZoomed));
    lbClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target === lbStage) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') {
        closeLightbox();
        return;
      }
      if (e.key === 'Tab') {
        const focusables = getFocusable();
        if (focusables.length < 2) {
          e.preventDefault();
          lbClose.focus();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }
})();
