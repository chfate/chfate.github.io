/* ==========================================================================
   CHRISTOS MOIRAS PORTFOLIO — GLOBAL SCRIPT
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {

  /* --------------------------------------------------------------------------
     1. SCROLL FADE-IN OBSERVER
     -------------------------------------------------------------------------- */
  const fadeElements = document.querySelectorAll('.fade-in');
  if (fadeElements.length > 0) {
    const fadeObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          fadeObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    fadeElements.forEach(el => fadeObserver.observe(el));
  }

  /* --------------------------------------------------------------------------
     2. HERO & LEAP OF FAITH SPEED LINES (CANVAS)
     -------------------------------------------------------------------------- */
  const canvas = document.getElementById('speed-lines-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width, height;
    let lines = [];
    const LINE_COUNT = 38;

    function resize() {
      const parent = canvas.parentElement;
      width = canvas.width = parent ? parent.offsetWidth : window.innerWidth;
      height = canvas.height = parent ? parent.offsetHeight : window.innerHeight;
    }
    function createLine() {
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        length: Math.random() * 35 + 20,
        speedY: Math.random() * 0.4 + 0.25,
        opacity: Math.random() * 0.35 + 0.1,
        width: Math.random() * 1.2 + 0.6
      };
    }
    function initLines() {
      lines = [];
      for (let i = 0; i < LINE_COUNT; i++) lines.push(createLine());
    }
    function animate() {
      ctx.clearRect(0, 0, width, height);
      lines.forEach(l => {
        ctx.beginPath();
        ctx.moveTo(l.x, l.y);
        ctx.lineTo(l.x, l.y + l.length);
        ctx.strokeStyle = `rgba(0, 240, 255, ${l.opacity})`;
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
    window.addEventListener('resize', () => { resize(); initLines(); });
    resize();
    initLines();
    animate();
  }

  /* --------------------------------------------------------------------------
     3. PROJECT FILTER TABS (INDEX.HTML) - ALL / FEATURED
     -------------------------------------------------------------------------- */
  const normalize = (value) => (value || '')
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ');

  const filterTabs = Array.from(document.querySelectorAll(
    '.filter-tab, .filter-btn, .filter-tabs [data-filter], .filter-nav [data-filter], .projects-filter [data-filter], .filter-container [data-filter]'
  ));
  const projectItems = Array.from(document.querySelectorAll('.project-item, .project-card'));

  function applyFilter(rawValue) {
    const filter = normalize(rawValue);
    const words = filter.split(' ').filter(Boolean);
    const isAll = !filter || filter === '*' || words.includes('all');
    const isFeatured = words.includes('featured');

    projectItems.forEach(item => {
      const categoryAttr = normalize(item.getAttribute('data-category') || '');
      const tagsAttr = normalize(item.getAttribute('data-tags') || '');
      const featuredAttr = normalize(item.getAttribute('data-featured') || '');
      const searchable = `${categoryAttr} ${tagsAttr} ${normalize(item.className || '')}`;

      const isItemFeatured =
        featuredAttr === 'true' ||
        featuredAttr === '1' ||
        featuredAttr === 'yes' ||
        categoryAttr.split(' ').includes('featured') ||
        tagsAttr.split(' ').includes('featured') ||
        item.classList.contains('featured') ||
        item.querySelector('.featured-badge, .badge-featured') !== null;

      let shouldShow = false;
      if (isAll) {
        shouldShow = true;
      } else if (isFeatured) {
        shouldShow = isItemFeatured;
      } else {
        shouldShow = searchable.includes(filter);
      }

      if (shouldShow) {
        item.classList.remove('hidden');
        item.style.display = '';
        item.classList.add('visible');
      } else {
        item.classList.add('hidden');
        item.style.display = 'none';
      }
    });
  }

  function activateTab(tabToActivate, value) {
    filterTabs.forEach(t => t.classList.toggle('active', t === tabToActivate));
    applyFilter(value);
  }

  if (filterTabs.length > 0 && projectItems.length > 0) {
    filterTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const value = tab.getAttribute('data-filter') || tab.textContent || '';
        activateTab(tab, value);
      });
    });

    // Hero button "All Projects" -> activates All tab WITHOUT .click() loop
    document.querySelectorAll('a[href="#work"], a[href="#projects"]').forEach(btn => {
      if (!normalize(btn.textContent).includes('all')) return;
      btn.addEventListener('click', () => {
        const allTab = filterTabs.find(t =>
          normalize(t.getAttribute('data-filter') || t.textContent).split(' ').includes('all')
        );
        if (allTab) activateTab(allTab, 'all');
        else applyFilter('all');
      });
    });

    // Respect the tab already marked as .active in HTML on page load
    const initialTab = filterTabs.find(t => t.classList.contains('active'));
    if (initialTab) {
      applyFilter(initialTab.getAttribute('data-filter') || initialTab.textContent || 'all');
    }
  }

  /* --------------------------------------------------------------------------
     4. GLOBAL LIGHTBOX GALLERY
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
           !img.closest('.site-nav') &&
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