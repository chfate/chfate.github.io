/* ============================================
   CHRISTOS MOIRAS — PORTFOLIO SCRIPTS
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {

  // ===== 1. NAV BACKGROUND ON SCROLL =====
  const nav = document.querySelector('.main-nav');
  if (nav) {
    const updateNav = () => {
      if (window.scrollY > 50) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', updateNav, { passive: true });
    updateNav();
  }

  // ===== 2. ACTIVE NAV LINK (Viewport Midpoint Based) =====
  const navSections = document.querySelectorAll('section[id]');
  const navLinksActive = document.querySelectorAll('.nav-link');
  const navLogo = document.querySelector('.nav-logo');
  if (navSections.length > 0) {
    const activateLink = () => {
      // HERO AREA
      if (window.scrollY < 200) {
        navLinksActive.forEach(link => link.classList.remove("active"));
        if (navLogo) navLogo.classList.add("active");
        return;
      } else {
        if (navLogo) navLogo.classList.remove("active");
      }
      let current = "";
      const viewportMiddle = window.innerHeight / 2;
      navSections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= viewportMiddle && rect.bottom >= viewportMiddle) {
          current = section.getAttribute("id");
        }
      });
      navLinksActive.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
          link.classList.add("active");
        }
      });
    };
    window.addEventListener("scroll", activateLink, { passive: true });
    activateLink();
  }

  // ===== 3. SMOOTH SCROLL =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const navHeight = parseInt(
          getComputedStyle(document.documentElement)
            .getPropertyValue('--nav-height')
        ) || 64;
        window.scrollTo({
          top: target.offsetTop - navHeight,
          behavior: 'smooth'
        });
      }
    });
  });

 /* ==========================================================================
   SUBTLE SPIDER-VERSE SPEED LINES (Hero Canvas)
   ========================================================================== */
const canvas = document.getElementById("dustCanvas");
if (canvas) {
  const ctx = canvas.getContext("2d");
  let streaks = [];
  const streakCount = 22; // Λίγες γραμμές για καθαρό αποτέλεσμα

  // Χρώματα Miles / Spider-Verse
  const colorPalette = [
    { r: 0, g: 240, b: 255 },   // Cyan
    { r: 255, g: 42, b: 109 },  // Neon Pink / Crimson
    { r: 77, g: 166, b: 255 }   // Electric Blue
  ];

  function resizeCanvas() {
    canvas.width = canvas.parentElement.offsetWidth || window.innerWidth;
    canvas.height = canvas.parentElement.offsetHeight || 500;
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  class SpeedStreak {
    constructor() {
      this.reset(true);
    }

    reset(initial = false) {
      this.x = Math.random() * canvas.width;
      this.y = initial ? Math.random() * (canvas.height + 100) - 50 : -80;
      this.length = Math.random() * 40 + 30;
      this.width = Math.random() > 0.6 ? 1.5 : 1;
      // Μειωμένη ταχύτητα για πολύ πιο αργή και ατμοσφαιρική κίνηση:
      this.speedY = Math.random() * 0.4 + 0.25; 
      this.color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      this.maxAlpha = Math.random() * 0.22 + 0.10;
      this.alpha = initial ? this.maxAlpha * Math.random() : 0;
      this.fadeIn = true;
    }

    update() {
      this.y += this.speedY;
      if (this.fadeIn) {
        this.alpha += 0.004; // Πιο αργό fade in
        if (this.alpha >= this.maxAlpha) this.fadeIn = false;
      }
      if (this.y > canvas.height - 70) {
        this.alpha -= 0.005; // Πιο αργό fade out
      }
      if (this.y > canvas.height + 40 || this.alpha <= 0) {
        this.reset();
      }
    }

    draw() {
      if (this.alpha <= 0) return;

      // Gradient για να σβήνει μαλακά πάνω και κάτω η γραμμή
      const grad = ctx.createLinearGradient(this.x, this.y, this.x, this.y + this.length);
      const { r, g, b } = this.color;
      grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0)`);
      grad.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, ${this.alpha})`);
      grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

      ctx.beginPath();
      ctx.strokeStyle = grad;
      ctx.lineWidth = this.width;
      ctx.moveTo(this.x, this.y);
      ctx.lineTo(this.x, this.y + this.length);
      ctx.stroke();
    }
  }

  // Δημιουργία γραμμών
  streaks = [];
  for (let i = 0; i < streakCount; i++) {
    streaks.push(new SpeedStreak());
  }

  // Animation Loop
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    streaks.forEach((s) => {
      s.update();
      s.draw();
    });
    requestAnimationFrame(animate);
  }
  animate();
}

  // ===== 5. PROJECT FILTER TABS =====
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectItems = document.querySelectorAll('.project-item');
  if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        projectItems.forEach(item => {
          if (filter === 'all' || item.dataset.category === filter) {
            item.classList.remove('hidden');
          } else {
            item.classList.add('hidden');
          }
        });
      });
    });
  }

  // ===== 6. IMAGE ZOOM LIGHTBOX =====
  const targetImages = document.querySelectorAll(
    '.project-content img, .intro-showcase-grid img, .topdown-grid img, .pair-img-wrap img, .topdown-stack img, .gallery-grid img'
  );

  if (targetImages.length > 0) {
    // Δημιουργία των Lightbox DOM elements
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox-modal';
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-label', 'Image preview');

    lightbox.innerHTML = `
      <button class="lightbox-close" aria-label="Close image preview">&times;</button>
      <img class="lightbox-content" src="" alt="Enlarged preview" />
      <div class="lightbox-caption"></div>
    `;
    document.body.appendChild(lightbox);

    const lightboxImg = lightbox.querySelector('.lightbox-content');
    const lightboxCaption = lightbox.querySelector('.lightbox-caption');
    const closeBtn = lightbox.querySelector('.lightbox-close');

    function openLightbox(src, altText, captionText) {
      lightboxImg.src = src;
      lightboxImg.alt = altText || 'Preview';
      lightboxCaption.textContent = captionText || altText || '';
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden'; // Κλείδωμα scroll
    }

    function closeLightbox() {
      lightbox.classList.remove('active');
      document.body.style.overflow = ''; // Επαναφορά scroll
      setTimeout(() => {
        lightboxImg.src = '';
      }, 250);
    }

    // Event Listeners σε όλες τις εικόνες του project
    targetImages.forEach(img => {
      img.addEventListener('click', () => {
        const figure = img.closest('figure');
        const figcaption = figure ? figure.querySelector('figcaption') : null;
        const captionText = figcaption ? figcaption.textContent.trim() : (img.getAttribute('alt') || '');
        
        openLightbox(img.currentSrc || img.src, img.alt, captionText);
      });
    });

    // Κλείσιμο με κλικ στο κουμπί X
    closeBtn.addEventListener('click', closeLightbox);

    // Κλείσιμο με κλικ έξω από την εικόνα
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    // Κλείσιμο με το πλήκτρο ESC
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
      }
    });
  }

});