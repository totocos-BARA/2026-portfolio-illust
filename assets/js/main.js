(() => {
  // 1) 모바일 메뉴 토글
  const navToggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      navToggle.textContent = mobileMenu.classList.contains('hidden') ? '≡' : '×';
    });
    mobileMenu.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        navToggle.textContent = '≡';
      })
    );
  }

  // 2) Reveal 애니메이션 (IntersectionObserver)
  const setupReveal = () => {
    const revealEls = document.querySelectorAll('.reveal:not(.is-visible)');
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
      );
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    }
  };
  setupReveal();

  // 3) 헤더 스크롤 시 (Hero 풀스크린 위에서는 투명, 지나면 화이트)
  const header = document.querySelector('header');
  const hero = document.getElementById('top');
  if (header) {
    const onScroll = () => {
      const threshold = hero ? hero.offsetHeight - 80 : 80;
      if (window.scrollY > threshold) header.classList.add('is-scrolled');
      else header.classList.remove('is-scrolled');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 4) 갤러리 렌더링 (works.js 데이터로 DOM 동적 생성)
  const escapeHTML = (s) => (s || '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  // Featured 영역
  const featuredHost = document.getElementById('featured-host');
  if (featuredHost && Array.isArray(window.WORKS_FEATURED)) {
    featuredHost.innerHTML = window.WORKS_FEATURED.map((w, i) => `
      <figure class="feature-card reveal" data-idx="${i}" data-group="featured">
        <img src="${escapeHTML(w.src)}" alt="${escapeHTML(w.title)}" loading="${i === 0 ? 'eager' : 'lazy'}" />
        <figcaption class="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span class="font-bold text-base md:text-lg">${escapeHTML(w.title)}</span>
          <span class="text-xs text-muted font-mono uppercase tracking-wider">${escapeHTML(w.year)} · ${escapeHTML(w.credit)}</span>
        </figcaption>
      </figure>
    `).join('');
  }

  // Masonry 메인 갤러리
  const masonryHost = document.getElementById('masonry-host');
  if (masonryHost && Array.isArray(window.WORKS)) {
    masonryHost.innerHTML = window.WORKS.map((w, i) => `
      <a class="masonry-item reveal" data-idx="${i}" data-group="works" tabindex="0" role="button" aria-label="${escapeHTML(w.title)} 확대 보기">
        <img src="${escapeHTML(w.src)}" alt="${escapeHTML(w.title)}" loading="lazy" />
        <div class="caption-overlay">
          <p class="caption-title">${escapeHTML(w.title)}</p>
          <p class="caption-meta">${escapeHTML(w.year)} · ${escapeHTML(w.credit)}</p>
        </div>
      </a>
    `).join('');
  }

  // Minor 부가 갤러리 (NPC/몬스터 등)
  const minorHost = document.getElementById('minor-host');
  if (minorHost && Array.isArray(window.WORKS_MINOR)) {
    minorHost.innerHTML = window.WORKS_MINOR.map((w, i) => `
      <a class="minor-item reveal" data-idx="${i}" data-group="minor" tabindex="0" role="button" aria-label="${escapeHTML(w.title)} 확대 보기">
        <img src="${escapeHTML(w.src)}" alt="${escapeHTML(w.title)}" loading="lazy" />
        <div class="minor-caption">${escapeHTML(w.title)}</div>
      </a>
    `).join('');
  }

  // 동적 추가 요소에도 reveal 관찰 적용
  setupReveal();

  // 5) 라이트박스 (멀티 갤러리 + 줌/팬)
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    const lbImg = lightbox.querySelector('.lightbox-img');
    const lbCaption = lightbox.querySelector('.lightbox-caption');
    const lbCounter = lightbox.querySelector('.lightbox-counter');
    const lbClose = lightbox.querySelector('.lightbox-close');
    const lbPrev = lightbox.querySelector('.lightbox-prev');
    const lbNext = lightbox.querySelector('.lightbox-next');
    const stage = lightbox.querySelector('.lightbox-stage');

    // 데이터 소스 (그룹별)
    const groups = {
      featured: window.WORKS_FEATURED || [],
      works: window.WORKS || [],
      minor: window.WORKS_MINOR || [],
    };
    const toItem = (w) => ({
      src: w.src,
      alt: w.title || '',
      caption: w.title && w.credit ? `${w.title} — ${w.year} · ${w.credit}` : (w.title || ''),
    });

    let items = [];
    let currentIndex = -1;

    // 줌/팬 상태
    const ZOOM_MIN = 1, ZOOM_MAX = 5, ZOOM_STEP = 0.4, ZOOM_CLICK = 2.2;
    let scale = 1, panX = 0, panY = 0;
    let isDragging = false, didDrag = false;
    let dragStartX = 0, dragStartY = 0, dragStartPanX = 0, dragStartPanY = 0;

    const applyTransform = () => {
      lbImg.style.transform = `translate(${panX}px, ${panY}px) scale(${scale})`;
    };
    const clampPan = () => {
      if (scale <= 1) { panX = 0; panY = 0; return; }
      const r = lbImg.getBoundingClientRect();
      const overX = Math.max(0, (r.width - window.innerWidth) / 2 + 80);
      const overY = Math.max(0, (r.height - window.innerHeight) / 2 + 80);
      panX = Math.max(-overX, Math.min(overX, panX));
      panY = Math.max(-overY, Math.min(overY, panY));
    };
    const setZoom = (next, focusX, focusY) => {
      const prev = scale;
      const newScale = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, next));
      if (newScale === prev) return;
      if (typeof focusX === 'number' && typeof focusY === 'number' && prev > 0) {
        const rect = lbImg.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const offsetX = focusX - cx;
        const offsetY = focusY - cy;
        const ratio = newScale / prev;
        panX = panX - offsetX * (ratio - 1);
        panY = panY - offsetY * (ratio - 1);
      }
      scale = newScale;
      if (scale <= 1) {
        scale = 1; panX = 0; panY = 0;
        lightbox.classList.remove('is-zoomed');
      } else {
        lightbox.classList.add('is-zoomed');
        clampPan();
      }
      applyTransform();
    };
    const resetZoom = () => {
      scale = 1; panX = 0; panY = 0;
      lightbox.classList.remove('is-zoomed');
      lightbox.classList.remove('is-panning');
      const prevTransition = lbImg.style.transition;
      lbImg.style.transition = 'none';
      applyTransform();
      requestAnimationFrame(() => { lbImg.style.transition = prevTransition; });
    };

    const renderAt = (idx) => {
      if (idx < 0 || idx >= items.length) return;
      currentIndex = idx;
      const item = items[idx];
      resetZoom();
      lbImg.src = item.src;
      lbImg.alt = item.alt || '';
      lbCaption.textContent = item.caption || '';
      lbCounter.textContent = `${idx + 1} / ${items.length}`;
      lbPrev.style.visibility = idx === 0 ? 'hidden' : 'visible';
      lbNext.style.visibility = idx === items.length - 1 ? 'hidden' : 'visible';
    };
    const open = (groupKey, idx) => {
      const arr = groups[groupKey] || [];
      items = arr.map(toItem);
      renderAt(idx);
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.classList.add('lightbox-open');
    };
    const close = () => {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('lightbox-open');
      resetZoom();
      lbImg.src = '';
      items = [];
      currentIndex = -1;
    };

    // 작품 카드 클릭 → 라이트박스
    document.body.addEventListener('click', (e) => {
      const target = e.target.closest('[data-group]');
      if (!target) return;
      const group = target.getAttribute('data-group');
      const idx = parseInt(target.getAttribute('data-idx'), 10) || 0;
      e.preventDefault();
      open(group, idx);
    });

    // 키보드로도 카드 열기 (Enter / Space)
    document.body.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const target = e.target.closest('[data-group]');
      if (!target) return;
      e.preventDefault();
      const group = target.getAttribute('data-group');
      const idx = parseInt(target.getAttribute('data-idx'), 10) || 0;
      open(group, idx);
    });

    // 버튼 핸들러
    lbClose.addEventListener('click', (e) => { e.stopPropagation(); close(); });
    lbPrev.addEventListener('click', (e) => { e.stopPropagation(); if (currentIndex > 0) renderAt(currentIndex - 1); });
    lbNext.addEventListener('click', (e) => { e.stopPropagation(); if (currentIndex < items.length - 1) renderAt(currentIndex + 1); });

    // 배경 클릭 → 닫기, stage 클릭 → 차단
    stage.addEventListener('click', (e) => e.stopPropagation());
    lightbox.addEventListener('click', () => close());

    // 이미지 클릭 → 확대/축소 토글
    lbImg.addEventListener('click', (e) => {
      e.stopPropagation();
      if (didDrag) { didDrag = false; return; }
      if (scale === 1) setZoom(ZOOM_CLICK, e.clientX, e.clientY);
      else setZoom(1);
    });
    lbImg.addEventListener('dblclick', (e) => e.preventDefault());

    // 휠 줌
    lightbox.addEventListener('wheel', (e) => {
      if (!lightbox.classList.contains('is-open')) return;
      e.preventDefault();
      const dir = e.deltaY < 0 ? 1 : -1;
      setZoom(scale + dir * ZOOM_STEP, e.clientX, e.clientY);
    }, { passive: false });

    // 마우스 팬
    lbImg.addEventListener('mousedown', (e) => {
      if (scale === 1) return;
      e.preventDefault();
      isDragging = true; didDrag = false;
      dragStartX = e.clientX; dragStartY = e.clientY;
      dragStartPanX = panX; dragStartPanY = panY;
      lightbox.classList.add('is-panning');
    });
    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      if (Math.abs(dx) + Math.abs(dy) > 4) didDrag = true;
      panX = dragStartPanX + dx; panY = dragStartPanY + dy;
      clampPan(); applyTransform();
    });
    window.addEventListener('mouseup', () => {
      if (!isDragging) return;
      isDragging = false;
      lightbox.classList.remove('is-panning');
    });

    // 터치 팬
    let touchStartX = 0, touchStartY = 0, touchStartPanX = 0, touchStartPanY = 0, isTouching = false;
    lbImg.addEventListener('touchstart', (e) => {
      if (scale === 1) return;
      if (e.touches.length !== 1) return;
      isTouching = true; didDrag = false;
      const t = e.touches[0];
      touchStartX = t.clientX; touchStartY = t.clientY;
      touchStartPanX = panX; touchStartPanY = panY;
    }, { passive: true });
    lbImg.addEventListener('touchmove', (e) => {
      if (!isTouching || e.touches.length !== 1) return;
      const t = e.touches[0];
      const dx = t.clientX - touchStartX;
      const dy = t.clientY - touchStartY;
      if (Math.abs(dx) + Math.abs(dy) > 4) didDrag = true;
      panX = touchStartPanX + dx; panY = touchStartPanY + dy;
      clampPan(); applyTransform();
      e.preventDefault();
    }, { passive: false });
    lbImg.addEventListener('touchend', () => { isTouching = false; });

    // 키보드
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft' && currentIndex > 0 && scale === 1) renderAt(currentIndex - 1);
      else if (e.key === 'ArrowRight' && currentIndex < items.length - 1 && scale === 1) renderAt(currentIndex + 1);
      else if (e.key === '+' || e.key === '=') setZoom(scale + ZOOM_STEP);
      else if (e.key === '-' || e.key === '_') setZoom(scale - ZOOM_STEP);
      else if (e.key === '0') setZoom(1);
    });
  }
})();
