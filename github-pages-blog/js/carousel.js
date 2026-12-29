    // Featured projects carousel data - pulls from external repos' brag/promo outputs
    const featuredProjects = [
      { name: "darkmoon", desc: "Solo browser combat game — React 19, Three.js, Socket.io. Multiplayer and mobile in progress", repo: "https://github.com/nitsuah/darkmoon", liveUrl: "https://darkmoon.dev", videoUrl: "", posterUrl: "https://darkmoon.dev/og-image.jpg", tags: ["React 19", "Three.js", "Socket.io"] },
      { name: "vigil", desc: "Points at a GitHub repo, audits its docs, CI, tests, and security, and opens PRs with the fixes", repo: "https://github.com/nitsuah/vigil", liveUrl: "https://vigil.nitsuah.io/", videoUrl: "https://nitsuah.github.io/vigil/assets/vigil.mp4", posterUrl: "https://nitsuah.github.io/vigil/assets/poster.jpg", tags: ["Security", "GitHub", "Automation"] },
      { name: "fire", desc: "Self-hosted FIRE tracker — net worth, projections, and a read-only MCP server for LLM clients; your financial data stays on your machine", repo: "https://github.com/nitsuah/fire", liveUrl: "https://fire.nitsuah.io/", videoUrl: "https://nitsuah.github.io/fire/assets/fire-tracker.mp4", posterUrl: "https://nitsuah.github.io/fire/assets/poster.jpg", tags: ["Go", "PostgreSQL", "MCP"] },
      { name: "kryptos", desc: "An ongoing attempt at the CIA's unsolved Kryptos K4 cipher — classical cryptanalysis, automated hypothesis testing, reproducible results", repo: "https://github.com/nitsuah/kryptos", liveUrl: "https://kryptos.nitsuah.io/", videoUrl: "", posterUrl: "https://kryptos.nitsuah.io/og-image.jpg", tags: ["Cryptanalysis", "Python", "Research"] },
      { name: "games", desc: "Browser arcade — seven classic games (asteroids, tanks, breakout, snake, and more) rebuilt in Next.js and Three.js", repo: "https://github.com/nitsuah/games", liveUrl: "https://arcade.nitsuah.io", videoUrl: "", posterUrl: "https://arcade.nitsuah.io/icon-512.png", tags: ["Next.js", "Three.js", "Games"] },
      { name: "vhs", desc: "Scan tapes with barcode or AI vision, track condition and value, and manage your collection with optional serverless deployment", repo: "https://github.com/nitsuah/vhs", liveUrl: "https://vhs.nitsuah.io/", videoUrl: "https://nitsuah.github.io/vhs/brag.mp4", posterUrl: "https://nitsuah.github.io/vhs/brag.jpg", tags: ["AI Vision", "Next.js", "Collection"] }
    ];

    // Render carousel
    const carouselTrack = document.getElementById('carousel-track');
    const carouselIndicators = document.getElementById('carousel-indicators');
    let currentIndex = 0;

    featuredProjects.forEach((p, i) => {
      const card = document.createElement('article');
      card.className = 'project-card';
      card.innerHTML = `
        <div class="project-video">
          <video ${p.videoUrl ? `src="${p.videoUrl}"` : ''} poster="${p.posterUrl}" muted playsinline preload="metadata" aria-label="Video demo of ${p.name}"></video>
          <div class="play-overlay"><div class="play-icon">▶</div></div>
        </div>
        <div class="project-info">
          <h3 class="project-name">${p.name}</h3>
          <p class="project-desc">${p.desc}</p>
          <div class="project-tags">
            ${p.tags.map(t => `<span class="project-tag">${t}</span>`).join('')}
          </div>
          <div class="project-links">
            <a href="${p.repo}" target="_blank" rel="noopener" class="project-link secondary">Code</a>
            <a href="${p.liveUrl}" target="_blank" rel="noopener" class="project-link primary">Live Demo</a>
          </div>
        </div>
      `;
      carouselTrack.appendChild(card);

      // Create indicator
      const indicator = document.createElement('button');
      indicator.className = 'carousel-indicator' + (i === 0 ? ' active' : '');
      indicator.setAttribute('aria-label', 'Go to ' + p.name);
      indicator.addEventListener('click', () => goToSlide(i));
      carouselIndicators.appendChild(indicator);
    });

    // Carousel navigation
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const indicators = carouselIndicators.querySelectorAll('.carousel-indicator');
    const cardWidth = 344; // card width + gap

    function updateCarousel() {
      carouselTrack.scrollTo({ left: currentIndex * cardWidth, behavior: 'smooth' });
      indicators.forEach((ind, i) => ind.classList.toggle('active', i === currentIndex));
      prevBtn.disabled = currentIndex === 0;
      nextBtn.disabled = currentIndex === featuredProjects.length - 1;
    }

    function goToSlide(index) {
      currentIndex = Math.max(0, Math.min(index, featuredProjects.length - 1));
      updateCarousel();
    }

    prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
    nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));

    // Keyboard navigation
    carouselTrack.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') goToSlide(currentIndex - 1);
      if (e.key === 'ArrowRight') goToSlide(currentIndex + 1);
    });

    // Touch/swipe support
    let touchStartX = 0;
    carouselTrack.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
    carouselTrack.addEventListener('touchend', (e) => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        goToSlide(currentIndex + (diff > 0 ? 1 : -1));
      }
    }, { passive: true });

    // Auto-update indicators on scroll (for manual scroll)
    let scrollTimeout;
    carouselTrack.addEventListener('scroll', () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        const scrollLeft = carouselTrack.scrollLeft;
        const newIndex = Math.round(scrollLeft / cardWidth);
        if (newIndex !== currentIndex && newIndex >= 0 && newIndex < featuredProjects.length) {
          currentIndex = newIndex;
          updateCarousel();
        }
      }, 100);
    }, { passive: true });

    // Initialize
    updateCarousel();
