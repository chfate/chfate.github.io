/* ==========================================================================
   CHRISTOS MOIRAS PORTFOLIO — GLOBAL SCRIPT
   - Speed Lines on Hero (#dustCanvas) matching Personal Motto (Cyan & Crimson)
   - Scrollspy for Navbar (Blue line under Home / Work / About Me)
   - Project Filter Tabs (Featured / All Projects)
   - Global Dynamic Lightbox Gallery
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* SCROLL FADE-IN */
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));

  /* --------------------------------------------------------------------------
     1. HERO SPEED LINES CANVAS (#dustCanvas)
     Ακριβώς το ίδιο σχέδιο και χρώματα (Cyan + Crimson) με το Personal Motto
     -------------------------------------------------------------------------- */
  const canvas = document.getElementById('dustCanvas') || document.getElementById('speed-lines-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width, height;
    let lines = [];
    const LINE_COUNT = 20;

    function resize() {
      const parent = canvas.parentElement;
      width = canvas.width = parent ? parent.offsetWidth : window.innerWidth;
      height = canvas.height = parent ? parent.offsetHeight : window.innerHeight;
    }

    function createLine() {
      // 75% Cyan (#4da6ff), 25% Crimson (#ff2a6d) όπως στο Personal Motto
      const isCrimson = Math.random() > 0.72;
      const baseColor = isCrimson ? '255, 42, 109' : '77, 166, 255';
      const opacity = isCrimson ? (Math.random() * 0.4 + 0.3) : (Math.random() * 0.45 + 0.25);

      return {
        x: Math.random() * width,
        y: Math.random() * height,
        length: Math.random() * 38 + 22,
        speedY: Math.random() * 0.12 + 0.08, // Ομαλή πτώση
        width: Math.random() * 1.2 + 0.8,
        color: `rgba(${baseColor}, ${opacity})`
      };
    }

    function initLines() {
      lines = [];
      for (let i = 0; i < LINE_COUNT; i++) {
        lines.push(createLine());
      }
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);

      lines.forEach(l => {
        // Gradient εφέ (fade in/out στις άκρες όπως στο CSS του motto)
        const grad = ctx.createLinearGradient(l.x, l.y, l.x, l.y + l.length);
        grad.addColorStop(0, 'rgba(0, 0, 0, 0)');
        grad.addColorStop(0.5, l.color);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.beginPath();
        ctx.moveTo(l.x, l.y);
        ctx.lineTo(l.x, l.y + l.length);
        ctx.strokeStyle = grad;
        ctx.lineWidth = l.width;
        ctx.lineCap = 'round';
        ctx.stroke();

        l.y += l.speedY;
        if (l.y > height) {
          l.y = -l.length;
          l.x = Math.random() * width;
        }
      });

      requestAnimationFrame(animate);
    }

    window.addEventListener('resize', () => {
      resize();
      initLines();
    });

    resize();
    initLines();
    animate();
  }

  /* --------------------------------------------------------------------------
     2. NAVBAR SCROLLSPY & ACTIVE TAB (BLUE LINE UNDER HOME / WORK / ABOUT ME)
     -------------------------------------------------------------------------- */
  const homeLink = document.querySelector('.logo') || document.querySelector('.nav-links a[href="#"]') || document.querySelector('.nav-links a[href="#hero"]');
  const workSec = document.getElementById('work');
  const aboutSec = document.getElementById('about');
  const workLink = document.querySelector('.nav-links a[href="#work"]');
  const aboutLink = document.querySelector('.nav-links a[href="#about"]');

  function updateNavScrollspy() {
    if (!workSec || !aboutSec || !workLink || !aboutLink) return;

    const scrollY = window.scrollY;
    const navHeight = 70;
    const workTop = workSec.offsetTop - navHeight - 60;
    const aboutTop = aboutSec.offsetTop - navHeight - 120;
    const isAtBottom = (window.innerHeight + scrollY) >= document.documentElement.scrollHeight - 50;

    if (isAtBottom || scrollY >= aboutTop) {
      if (homeLink) homeLink.classList.remove('active');
      workLink.classList.remove('active');
      aboutLink.classList.add('active');
    } else if (scrollY >= workTop) {
      if (homeLink) homeLink.classList.remove('active');
      workLink.classList.add('active');
      aboutLink.classList.remove('active');
    } else {
      // Στο Hero / Αρχή: Ενεργοποίηση του Home
      if (homeLink) homeLink.classList.add('active');
      workLink.classList.remove('active');
      aboutLink.classList.remove('active');
    }
  }

  window.addEventListener('scroll', updateNavScrollspy, { passive: true });
  updateNavScrollspy();

  // Instant active feedback στο κλικ
  if (homeLink) {
    homeLink.addEventListener('click', () => {
      homeLink.classList.add('active');
      if (workLink) workLink.classList.remove('active');
      if (aboutLink) aboutLink.classList.remove('active');
    });
  }

  if (workLink) {
    workLink.addEventListener('click', () => {
      workLink.classList.add('active');
      if (homeLink) homeLink.classList.remove('active');
      if (aboutLink) aboutLink.classList.remove('active');
    });
  }

  if (aboutLink) {
    aboutLink.addEventListener('click', () => {
      aboutLink.classList.add('active');
      if (homeLink) homeLink.classList.remove('active');
      if (workLink) workLink.classList.remove('active');
    });
  }

  /* --------------------------------------------------------------------------
     3. PROJECT FILTER TABS (FEATURED / ALL PROJECTS)
     -------------------------------------------------------------------------- */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectItems = document.querySelectorAll('.project-item');

  if (filterButtons.length > 0 && projectItems.length > 0) {
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = (btn.getAttribute('data-filter') || '').trim().toLowerCase();

        projectItems.forEach(item => {
          const category = (item.getAttribute('data-category') || '').trim().toLowerCase();

          if (filter === 'all') {
            item.classList.remove('hidden');
          } else if (filter === 'featured') {
            if (category === 'featured') {
              item.classList.remove('hidden');
            } else {
              item.classList.add('hidden');
            }
          } else {
            if (category.includes(filter)) {
              item.classList.remove('hidden');
            } else {
              item.classList.add('hidden');
            }
          }
        });
      });
    });
  }

  /* --------------------------------------------------------------------------
     4. GLOBAL LIGHTBOX GALLERY (WITH PREV / NEXT CONTROLS)
     -------------------------------------------------------------------------- */
  initGlobalLightbox();
});

function initGlobalLightbox() {
  const imageSelector = `
    .lightbox-trigger,
    .project-content img,
    .intro-showcase-grid img,
    .full-figure img,
    .captioned-grid img,
    .stage-item img,
    .beat-card img,
    .gallery-grid img,
    .topdown-grid img,
    .topdown-stack img,
    .pair-img-wrap img,
    .area-thumb img,
    .area-featured-large img
  `;

  const candidateImages = Array.from(document.querySelectorAll(imageSelector)).filter(img => {
    return !img.closest('.site-footer') &&
           !img.closest('.main-nav') &&
           !img.classList.contains('no-lightbox');
  });

  if (candidateImages.length === 0) return;

  let overlay = document.getElementById('global-lightbox-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'global-lightbox-overlay';
    overlay.className = 'lightbox-overlay';
    overlay.innerHTML = `
      <button class="lightbox-close" aria-label="Close Lightbox">&times;</button>
      <button class="lightbox-prev" aria-label="Previous image">&#8249;</button>
      <button class="lightbox-next" aria-label="Next image">&#8250;</button>
      <div class="lightbox-content">
        <img class="lightbox-img" src="" alt="Fullscreen Preview" />
        <div class="lightbox-caption"></div>
        <div class="lightbox-counter"></div>
      </div>
    `;
    document.body.appendChild(overlay);
  }

  const lightboxImg = overlay.querySelector('.lightbox-img');
  const captionEl = overlay.querySelector('.lightbox-caption');
  const counterEl = overlay.querySelector('.lightbox-counter');
  const closeBtn = overlay.querySelector('.lightbox-close');
  const prevBtn = overlay.querySelector('.lightbox-prev');
  const nextBtn = overlay.querySelector('.lightbox-next');

  let activeGallery = [];
  let currentIndex = 0;

  function getCaption(img) {
    const parent = img.parentElement;
    if (parent) {
      const siblingCaption = parent.querySelector('.img-caption, .stage-caption, figcaption');
      if (siblingCaption && siblingCaption.textContent.trim()) {
        return siblingCaption.textContent.trim();
      }
    }
    return img.getAttribute('alt') || '';
  }

  function updateLightbox() {
    if (!activeGallery[currentIndex]) return;
    const currentImg = activeGallery[currentIndex];

    lightboxImg.style.opacity = '0';
    setTimeout(() => {
      lightboxImg.src = currentImg.src;
      lightboxImg.alt = currentImg.alt || 'Preview';
      captionEl.textContent = getCaption(currentImg);
      counterEl.textContent = `${currentIndex + 1} / ${activeGallery.length}`;
      lightboxImg.style.opacity = '1';
    }, 120);

    if (activeGallery.length <= 1) {
      prevBtn.style.display = 'none';
      nextBtn.style.display = 'none';
      counterEl.style.display = 'none';
    } else {
      prevBtn.style.display = 'flex';
      nextBtn.style.display = 'flex';
      counterEl.style.display = 'block';
    }
  }

  function openLightbox(imagesArray, startIndex) {
    activeGallery = imagesArray;
    currentIndex = startIndex;
    updateLightbox();
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  function showNext() {
    if (activeGallery.length <= 1) return;
    currentIndex = (currentIndex + 1) % activeGallery.length;
    updateLightbox();
  }

  function showPrev() {
    if (activeGallery.length <= 1) return;
    currentIndex = (currentIndex - 1 + activeGallery.length) % activeGallery.length;
    updateLightbox();
  }

  candidateImages.forEach((img) => {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', (e) => {
      e.preventDefault();
      const parentSection = img.closest('.project-section') || document.querySelector('.project-content');
      let galleryList = candidateImages;
      if (parentSection) {
        const sectionImages = Array.from(parentSection.querySelectorAll(imageSelector));
        if (sectionImages.length > 0) galleryList = sectionImages;
      }
      const clickedIndex = galleryList.indexOf(img);
      openLightbox(galleryList, clickedIndex !== -1 ? clickedIndex : 0);
    });
  });

  closeBtn.addEventListener('click', (e) => { e.stopPropagation(); closeLightbox(); });
  prevBtn.addEventListener('click', (e) => { e.stopPropagation(); showPrev(); });
  nextBtn.addEventListener('click', (e) => { e.stopPropagation(); showNext(); });

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay || e.target.classList.contains('lightbox-content')) {
      closeLightbox();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (!overlay.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showNext();
    if (e.key === 'ArrowLeft') showPrev();
  });

  let touchStartX = 0;
  overlay.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  overlay.addEventListener('touchend', (e) => {
    const diff = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(diff) > 50) {
      if (diff < 0) showNext();
      else showPrev();
    }
  }, { passive: true });
}