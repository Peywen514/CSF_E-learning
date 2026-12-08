/**
 * 財團法人中華民國電腦技能基金會 (CSF)
 * 官方線上學習地圖入口 - 核心互動邏輯
 * 
 * 包含：
 * 1. 行動端抽屜式側邊選單 (含遮罩與無障礙跳轉)
 * 2. 橫幅觸控滑動與自動循環輪播器
 * 3. 職能領域分類與即時關鍵字過濾引擎
 * 4. 學習路徑羅盤情境快捷聯動
 * 5. 全站功能按鈕動態波紋與微互動回饋
 */

document.addEventListener('DOMContentLoaded', () => {
  initDrawer();
  initCarousel();
  const catalogFilterApi = initCatalogFilters();
  initCompassShortcuts(catalogFilterApi);
  initRippleEffect();
  initPlanModal();
  initVideoModal();
  initNewsWidget();
});

// 將鍵盤焦點保留在開啟的視窗，關閉時回到原操作位置。
function createFocusManager(container, initialFocus) {
  let returnFocus = null;
  let active = false;
  const selector = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])';

  function onKeydown(event) {
    if (!active || event.key !== 'Tab') return;
    const items = [...container.querySelectorAll(selector)].filter((item) =>
      !item.closest('[inert], [aria-hidden="true"]') && item.getClientRects().length > 0
    );
    if (!items.length) {
      event.preventDefault();
      container.focus();
      return;
    }
    const first = items[0];
    const last = items[items.length - 1];
    if (!container.contains(document.activeElement) || (event.shiftKey && document.activeElement === first)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  document.addEventListener('keydown', onKeydown);
  return {
    open(trigger) {
      returnFocus = trigger || document.activeElement;
      active = true;
      (initialFocus || container).focus();
    },
    close() {
      if (!active) return;
      active = false;
      if (returnFocus && returnFocus.isConnected) returnFocus.focus({ preventScroll: true });
      returnFocus = null;
    }
  };
}

// 觸控裝置在標籤進入畫面時顯示效果；滑鼠裝置則沿用移入觸發。
function initAudienceLens() {
  const cards = document.querySelectorAll('.course-card');
  const hover = window.matchMedia('(hover: hover) and (pointer: fine)');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const playedOnTouch = new WeakSet();
  const timers = new WeakMap();

  function stopLens(card) {
    clearTimeout(timers.get(card));
    card.classList.remove('is-audience-active');
  }

  function playLens(card) {
    stopLens(card);
    card.classList.add('is-audience-active');
    timers.set(card, setTimeout(() => stopLens(card), 5000));
  }

  const observer = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const card = entry.target.closest('.course-card');
      if (card && !hover.matches && !reduceMotion.matches) {
        if (entry.isIntersecting && !playedOnTouch.has(card)) {
          playedOnTouch.add(card);
          playLens(card);
        } else if (!entry.isIntersecting) {
          stopLens(card);
        }
      }
    });
  }, { threshold: 0.5 }) : null;

  cards.forEach((card) => {
    const label = card.querySelector('.audience-label');
    if (label && observer) observer.observe(label);
    card.addEventListener('mouseenter', () => {
      if (hover.matches && !reduceMotion.matches) playLens(card);
    });
    card.addEventListener('mouseleave', () => {
      if (hover.matches) stopLens(card);
    });
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAudienceLens);
} else {
  initAudienceLens();
}

/* ==================================================
 * 1. 行動端導覽抽屜選單 (Navigation Drawer)
 * ================================================== */
function initDrawer() {
  const toggleBtn = document.querySelector('[data-drawer-toggle]');
  const closeBtn = document.querySelector('[data-drawer-close]');
  const drawer = document.querySelector('[data-nav-drawer]');
  const backdrop = document.querySelector('[data-drawer-backdrop]');
  const drawerLinks = document.querySelectorAll('.drawer-link, .drawer-footer-link');

  if (!drawer || !backdrop) return;
  const focusManager = createFocusManager(drawer, drawer.querySelector('.drawer-link'));
  drawer.inert = true;

  function openDrawer() {
    const rect = toggleBtn.getBoundingClientRect();
    drawer.style.setProperty('--menu-origin-x', `${rect.left + rect.width / 2}px`);
    drawer.style.setProperty('--menu-origin-y', `${rect.top + rect.height / 2}px`);
    drawer.classList.add('is-active');
    toggleBtn.classList.add('is-open');
    toggleBtn.closest('.site-header').classList.add('menu-open');
    drawer.inert = false;
    backdrop.classList.add('is-active');
    drawer.setAttribute('aria-hidden', 'false');
    if (toggleBtn) { toggleBtn.setAttribute('aria-expanded', 'true'); toggleBtn.setAttribute('aria-label', '關閉導覽選單'); }
    document.body.style.overflow = 'hidden';
    focusManager.open(toggleBtn);
  }

  function closeDrawer() {
    focusManager.close();
    drawer.classList.remove('is-active');
    toggleBtn.classList.remove('is-open');
    toggleBtn.closest('.site-header').classList.remove('menu-open');
    drawer.inert = true;
    backdrop.classList.remove('is-active');
    drawer.setAttribute('aria-hidden', 'true');
    if (toggleBtn) { toggleBtn.setAttribute('aria-expanded', 'false'); toggleBtn.setAttribute('aria-label', '打開導覽選單'); }
    document.body.style.overflow = '';
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => drawer.classList.contains('is-active') ? closeDrawer() : openDrawer());
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeDrawer);
  }

  backdrop.addEventListener('click', closeDrawer);

  drawerLinks.forEach((link) => {
    link.addEventListener('click', () => {
      closeDrawer();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-active')) {
      closeDrawer();
    }
  });
}

/* ==================================================
 * 2. 橫幅輪播器 (Touch Swipe Carousel)
 * ================================================== */
function initCarousel() {
  const carousel = document.querySelector('[data-carousel]');
  if (!carousel) return;

  const track = carousel.querySelector('[data-carousel-track]');
  const slides = carousel.querySelectorAll('.carousel-slide');
  const prevBtn = carousel.querySelector('[data-carousel-prev]');
  const nextBtn = carousel.querySelector('[data-carousel-next]');
  const dotsContainer = carousel.querySelector('[data-carousel-dots]');
  const playbackBtn = carousel.querySelector('[data-carousel-playback]');

  if (!track || slides.length === 0) return;

  let currentIndex = 0;
  const totalSlides = slides.length;
  const autoPlayDelay = 5000;
  let autoPlayTimer = null;
  let isPaused = false;
  let playbackRequested = false;

  if (dotsContainer) {
    dotsContainer.innerHTML = '';
    slides.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `carousel-dot ${idx === 0 ? 'is-active' : ''}`;
      dot.setAttribute('aria-label', `跳轉至第 ${idx + 1} 張輪播`);
      dot.addEventListener('click', () => goToSlide(idx));
      dotsContainer.appendChild(dot);
    });
  }

  const dots = dotsContainer ? dotsContainer.querySelectorAll('.carousel-dot') : [];

  function updateSlidePosition() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach((dot, idx) => {
      dot.classList.toggle('is-active', idx === currentIndex);
      if (idx === currentIndex) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
    slides.forEach((slide, idx) => {
      const isActive = idx === currentIndex;
      slide.classList.toggle('is-active', isActive);
      slide.inert = !isActive;
      slide.setAttribute('aria-hidden', String(!isActive));
      const ctaBtn = slide.querySelector('.slide-cta-btn');
      if (ctaBtn) {
        ctaBtn.classList.remove('has-sweep');
        if (isActive) {
          // 強制重繪以觸發單次掃光動畫
          void ctaBtn.offsetWidth;
          ctaBtn.classList.add('has-sweep');
        }
      }
    });
  }

  function goToSlide(index) {
    if (index < 0) {
      currentIndex = totalSlides - 1;
    } else if (index >= totalSlides) {
      currentIndex = 0;
    } else {
      currentIndex = index;
    }
    updateSlidePosition();
    resetAutoPlay();
  }

  function nextSlide() {
    goToSlide(currentIndex + 1);
  }

  function prevSlide() {
    goToSlide(currentIndex - 1);
  }

  if (nextBtn) nextBtn.addEventListener('click', nextSlide);
  if (prevBtn) prevBtn.addEventListener('click', prevSlide);

  function startAutoPlay() {
    if (autoPlayTimer) clearInterval(autoPlayTimer);
    if (isPaused || document.body.style.overflow === 'hidden' || (!playbackRequested && (carousel.matches(':hover') || carousel.contains(document.activeElement))) ) return;
    autoPlayTimer = setInterval(nextSlide, autoPlayDelay);
  }

  function stopAutoPlay() {
    if (autoPlayTimer) clearInterval(autoPlayTimer);
  }

  function resetAutoPlay() {
    stopAutoPlay();
    startAutoPlay();
  }

  if (playbackBtn) {
    playbackBtn.hidden = false;
    playbackBtn.addEventListener('click', () => {
      isPaused = !isPaused;
      const label = isPaused ? '播放輪播' : '暫停輪播';
      playbackBtn.setAttribute('aria-label', label);
      playbackBtn.title = label;
      playbackBtn.classList.toggle('is-paused', isPaused);
      playbackRequested = !isPaused;
      if (isPaused) stopAutoPlay();
      else startAutoPlay();
    });
  }

  carousel.addEventListener('mouseenter', () => {
    playbackRequested = false;
    stopAutoPlay();
  });
  carousel.addEventListener('mouseleave', startAutoPlay);
  carousel.addEventListener('focusin', () => {
    playbackRequested = false;
    stopAutoPlay();
  });
  carousel.addEventListener('focusout', (event) => {
    if (!carousel.contains(event.relatedTarget)) startAutoPlay();
  });

  // 手勢滑動偵測
  let startX = 0;
  let startY = 0;
  let isSwiping = false;

  carousel.addEventListener('touchstart', (e) => {
    stopAutoPlay();
    const touch = e.touches[0];
    startX = touch.clientX;
    startY = touch.clientY;
    isSwiping = true;
  }, { passive: true });

  carousel.addEventListener('touchmove', (e) => {
    if (!isSwiping) return;
    const touch = e.touches[0];
    const diffX = touch.clientX - startX;
    const diffY = touch.clientY - startY;

    if (Math.abs(diffY) > Math.abs(diffX)) {
      isSwiping = false;
    }
  }, { passive: true });

  carousel.addEventListener('touchend', (e) => {
    if (!isSwiping) return;
    const touch = e.changedTouches[0];
    const diffX = touch.clientX - startX;
    const swipeThreshold = 45;

    if (diffX < -swipeThreshold) {
      nextSlide();
    } else if (diffX > swipeThreshold) {
      prevSlide();
    }
    isSwiping = false;
    startAutoPlay();
  }, { passive: true });

  updateSlidePosition();
  startAutoPlay();
}

/* ==================================================
 * 3. 職能課程分類與即時關鍵字過濾
 * ================================================== */
function initCatalogFilters() {
  const tabBtns = document.querySelectorAll('[data-tab-filter]');
  const searchInput = document.querySelector('[data-search-input]');
  const courseCards = document.querySelectorAll('.course-card');
  const emptyState = document.querySelector('[data-empty-state]');
  const countDisplay = document.querySelector('[data-results-count]');
  const resetBtns = document.querySelectorAll('[data-filter-reset]');
  const showAllBtn = document.querySelector('[data-show-all-courses]');
  const grid = document.querySelector('[data-courses-grid]');
  const mobileViewport = window.matchMedia('(max-width: 768px)');

  if (!courseCards.length) return null;

  let activeCategory = 'all';
  let searchQuery = '';
  let onlyCert = false;
  let activeTag = '';
  let showMobilePreview = true;
  let lastPreview = null;

  // 動態更新各分類按鈕的實際課程筆數
  tabBtns.forEach((btn) => {
    const filter = btn.getAttribute('data-tab-filter');
    const countEl = btn.querySelector('.tab-count');
    if (!countEl || !filter) return;
    if (filter === 'all') {
      countEl.textContent = courseCards.length;
    } else {
      const matching = Array.from(courseCards).filter(c => (c.getAttribute('data-category') || '').split(/\s+/).includes(filter));
      countEl.textContent = matching.length;
    }
  });

  function setActiveTabUI(category) {
    tabBtns.forEach((btn) => {
      const isMatch = (btn.getAttribute('data-tab-filter') || 'all') === category;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
    });
  }

  function applyFilters() {
    let visibleCount = 0;
    const isPreview = mobileViewport.matches && showMobilePreview;
    if (grid && isPreview !== lastPreview) {
      const orderedCards = Array.from(courseCards);
      if (isPreview) orderedCards.sort((a, b) => Number(a.dataset.mobileFeatured || 99) - Number(b.dataset.mobileFeatured || 99));
      orderedCards.forEach((card) => grid.appendChild(card));
      lastPreview = isPreview;
    }
    if (showAllBtn) showAllBtn.hidden = !isPreview;

    courseCards.forEach((card) => {
      const cardCategory = card.getAttribute('data-category') || '';
      const hasCert = card.getAttribute('data-has-cert') === 'true';
      const cardTags = (card.getAttribute('data-tags') || '').split(/\s+/).filter(Boolean);
      let cardText = card.textContent.toLowerCase();

      // 特殊排除：視覺設計課程中的 PS/AI 指的是 Adobe Illustrator，搜尋 'ai' 時自動排除，避免與人工智慧混淆
      if (card.getAttribute('data-search-exclude-ai') === 'true') {
        cardText = cardText.replace(/\bai\b|、ai|，ai| ai/gi, ' illustrator ');
      }

      const matchesCategory = activeCategory === 'all' || cardCategory.split(/\s+/).includes(activeCategory);
      const matchesSearch = searchQuery === '' || cardText.includes(searchQuery);
      const matchesCert = !onlyCert || hasCert;
      const matchesTag = activeTag === '' || cardTags.includes(activeTag);

      if (matchesCategory && matchesSearch && matchesCert && matchesTag && (!isPreview || card.hasAttribute('data-mobile-featured'))) {
        card.style.display = 'flex';
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });

    const isFiltered = activeCategory !== 'all' || searchQuery !== '' || onlyCert || activeTag !== '';

    if (countDisplay) {
      if (isPreview) {
        countDisplay.textContent = `先顯示 ${visibleCount} 門精選課程，共 ${courseCards.length} 門`;
      } else if (onlyCert) {
        countDisplay.textContent = `顯示 ${visibleCount} 門可挑戰官方證照課程`;
      } else if (activeTag === 'beginner') {
        countDisplay.textContent = `顯示 ${visibleCount} 門入門推薦課程`;
      } else if (activeTag === 'efficiency') {
        countDisplay.textContent = `顯示 ${visibleCount} 門效率實戰課程`;
      } else {
        countDisplay.textContent = `顯示 ${visibleCount} 門精選課程`;
      }
    }

    resetBtns.forEach((btn) => {
      if (!btn.closest('[data-empty-state]')) {
        btn.hidden = !isFiltered;
      }
    });

    if (emptyState) {
      emptyState.style.display = visibleCount === 0 ? 'block' : 'none';
    }
  }

  function setFilterState({ category = 'all', search = '', certOnly = false, tag = '' } = {}) {
    showMobilePreview = false;
    activeCategory = category;
    searchQuery = search.trim().toLowerCase();
    onlyCert = Boolean(certOnly);
    activeTag = tag;

    setActiveTabUI(activeCategory);
    if (searchInput) {
      searchInput.value = search;
    }
    applyFilters();
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      showMobilePreview = false;
      activeCategory = btn.getAttribute('data-tab-filter') || 'all';
      onlyCert = false;
      activeTag = '';
      setActiveTabUI(activeCategory);
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      showMobilePreview = false;
      searchQuery = e.target.value.trim().toLowerCase();
      onlyCert = false;
      activeTag = '';
      applyFilters();
    });
  }

  resetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setFilterState({ category: 'all', search: '', certOnly: false, tag: '' });
    });
  });

  if (showAllBtn) showAllBtn.addEventListener('click', () => setFilterState());
  mobileViewport.addEventListener('change', applyFilters);

  applyFilters();

  return { setFilterState };
}

/* ==================================================
 * 4. 學習路徑羅盤快捷連動
 * ================================================== */
function initCompassShortcuts(catalogFilterApi) {
  const shortcutTriggers = document.querySelectorAll('[data-compass-filter]');
  const catalogSection = document.getElementById('catalog');

  shortcutTriggers.forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const targetCategory = trigger.getAttribute('data-compass-filter') || 'all';
      const targetSearch = trigger.getAttribute('data-compass-search') || '';
      const targetCert = trigger.getAttribute('data-compass-cert') === 'true';
      const targetTag = trigger.getAttribute('data-compass-tag') || '';

      if (catalogFilterApi) {
        catalogFilterApi.setFilterState({
          category: targetCategory,
          search: targetSearch,
          certOnly: targetCert,
          tag: targetTag
        });
      }

      if (catalogSection) {
        catalogSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // 僅在「手機與觸控行動裝置」滑動入鏡時，3 張學習路徑卡片文字依序輕巧彈跳放大（電腦滑鼠不觸發）
  const isMobileDevice = window.matchMedia('(hover: none) and (max-width: 820px)').matches || ('ontouchstart' in window && window.innerWidth <= 820);
  if (isMobileDevice) {
    const compassGrid = document.querySelector('.compass-grid');
    const compassCards = compassGrid ? compassGrid.querySelectorAll('.compass-card') : [];
    if (compassGrid && compassCards.length && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            compassCards.forEach((card, index) => {
              setTimeout(() => {
                card.classList.add('is-popping');
                setTimeout(() => card.classList.remove('is-popping'), 800);
              }, index * 140);
            });
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2 });
      observer.observe(compassGrid);
    }
  }
}

/* ==================================================
 * 5. 全站功能按鈕動態微互動回饋 (Dynamic Ripple)
 * ================================================== */
function initRippleEffect() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.slide-cta-btn, .slide-secondary-btn, .course-action-btn, .nav-cta-btn, .tab-btn, .compass-card, .drawer-link, .carousel-nav-btn, .drawer-footer-link');
    if (!btn) return;

    btn.classList.add('has-ripple');
    const rect = btn.getBoundingClientRect();
    const circle = document.createElement('span');
    const diameter = Math.max(rect.width, rect.height);
    const radius = diameter / 2;

    circle.style.width = `${diameter}px`;
    circle.style.height = `${diameter}px`;
    circle.style.left = `${e.clientX - rect.left - radius}px`;
    circle.style.top = `${e.clientY - rect.top - radius}px`;
    circle.className = 'ripple-circle';

    if (
      btn.classList.contains('nav-cta-btn') ||
      btn.classList.contains('compass-card') ||
      btn.classList.contains('drawer-link') ||
      btn.classList.contains('tab-btn') ||
      btn.classList.contains('course-action-btn')
    ) {
      circle.classList.add('dark');
    }

    const existing = btn.querySelector('.ripple-circle');
    if (existing) existing.remove();

    btn.appendChild(circle);

    setTimeout(() => {
      circle.remove();
    }, 450);
  });
}


/* ==================================================
 * 7. 方案選擇彈窗 (Plan Duration Modal)
 * ================================================== */
function initPlanModal() {
  const modal = document.getElementById('planModal');
  const closeBtn = document.getElementById('planModalClose');
  const courseNameEl = document.getElementById('planModalCourseName');
  const unlimitedBtn = document.getElementById('planUnlimitedBtn');
  const oneYearBtn = document.getElementById('planOneYearBtn');

  if (!modal) return;
  const focusManager = createFocusManager(modal, closeBtn);

  const coursePlans = {
    genai: {
      title: '生成式AI全解析｜從工具應用到系統開發的技術核心黃金雙軌課',
      unlimitedUrl: 'https://www.pressplay.cc/project/5C34C35673D3AAD4CF5C7CD8BD9D17CA/about',
      oneYearUrl: 'https://nabi.104.com.tw/course/csf/05325ed1-fca1-44fa-a632-e06950ac9aad'
    },
    excel: {
      title: 'AIＸ數據分析術：從報表到洞察，全面升級你的職場決策力',
      unlimitedUrl: 'https://www.pressplay.cc/project/EB4D51AA5DF9A1CA6CA8002D4F3CBB38/about',
      oneYearUrl: 'https://nabi.104.com.tw/course/csf/d3e6e5ed-b2dd-4283-9819-927770a0c0b5'
    }
  };

  function openModal(courseKey, trigger) {
    const data = coursePlans[courseKey];
    if (!data) return;

    if (courseNameEl) courseNameEl.textContent = data.title;
    if (unlimitedBtn) unlimitedBtn.href = data.unlimitedUrl;
    if (oneYearBtn) oneYearBtn.href = data.oneYearUrl;

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    focusManager.open(trigger);
  }

  function closeModal() {
    focusManager.close();
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // 全域委派監聽：點擊任何具有 data-open-plan-modal 屬性的按鈕即開啟彈窗
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-plan-modal]');
    if (!trigger) return;
    e.preventDefault();
    const courseKey = trigger.getAttribute('data-open-plan-modal');
    openModal(courseKey, trigger);
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });

  // 點擊前往方案後自動關閉彈窗
  if (unlimitedBtn) unlimitedBtn.addEventListener('click', () => setTimeout(closeModal, 400));
  if (oneYearBtn) oneYearBtn.addEventListener('click', () => setTimeout(closeModal, 400));

  // 手機版底部抽屜：支援下滑手勢收起 & 點擊頂部拉條收起
  const dialog = modal.querySelector('.plan-modal-dialog');
  const sheetHandle = document.getElementById('planSheetHandle');
  if (sheetHandle) {
    sheetHandle.addEventListener('click', closeModal);
  }
  if (dialog) {
    let touchStartY = 0;
    let currentDeltaY = 0;
    let isDragging = false;

    dialog.addEventListener('touchstart', (e) => {
      if (window.innerWidth > 640 || dialog.scrollTop > 0) return;
      touchStartY = e.touches[0].clientY;
      currentDeltaY = 0;
      isDragging = true;
    }, { passive: true });

    dialog.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      const deltaY = e.touches[0].clientY - touchStartY;
      if (deltaY > 0 && dialog.scrollTop <= 0) {
        currentDeltaY = deltaY;
        dialog.style.transition = 'none';
        dialog.style.transform = `translateY(${deltaY}px)`;
      } else {
        currentDeltaY = 0;
      }
    }, { passive: true });

    dialog.addEventListener('touchend', () => {
      if (!isDragging) return;
      isDragging = false;
      dialog.style.transition = '';
      dialog.style.transform = '';
      if (currentDeltaY > 90) {
        closeModal();
      }
      currentDeltaY = 0;
    }, { passive: true });
  }
}

/* ==================================================
 * 8. 數位影音播放燈箱 (YouTube Lightbox Modal)
 * ================================================== */
function initVideoModal() {
  const modal = document.getElementById('videoModal');
  const closeBtn = document.getElementById('videoModalClose');
  const titleEl = document.getElementById('videoModalTitle');
  const embedWrap = document.getElementById('videoEmbedWrap');
  const cards = document.querySelectorAll('.video-card');

  if (!modal || !embedWrap || !cards.length) return;
  const focusManager = createFocusManager(modal, closeBtn);

  // 若卡片已填入 data-video-id，自動載入對應 YouTube 高畫質縮圖
  cards.forEach((card) => {
    const videoId = (card.dataset.videoId || '').trim();
    const thumbWrap = card.querySelector('.video-thumb-wrap');
    if (videoId && thumbWrap) {
      const placeholder = thumbWrap.querySelector('.video-thumb-placeholder');
      if (placeholder) placeholder.remove();
      const img = document.createElement('img');
      img.src = `https://i.ytimg.com/vi/${encodeURIComponent(videoId)}/maxresdefault.jpg`;
      img.onerror = () => {
        if (!img.dataset.fallback) {
          img.dataset.fallback = '1';
          img.src = `https://i.ytimg.com/vi/${encodeURIComponent(videoId)}/hqdefault.jpg`;
        }
      };
      img.alt = card.dataset.videoTitle || '數位影音縮圖';
      img.className = 'video-thumb-img';
      img.loading = 'lazy';
      thumbWrap.prepend(img);
    }
  });

  function openVideo(videoId, title, startSeconds, trigger) {
    if (titleEl) titleEl.textContent = title || '數位影音播放';

    if (videoId) {
      const iframe = document.createElement('iframe');
      const startParam = startSeconds ? `&start=${encodeURIComponent(startSeconds)}` : '';
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0${startParam}`;
      iframe.title = title || 'YouTube 影片播放器';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      embedWrap.replaceChildren(iframe);
    } else {
      const msg = document.createElement('div');
      msg.className = 'video-placeholder-msg';
      msg.innerHTML = '<strong>尚未指定 YouTube 影片 ID</strong><span>請提供基金會 YouTube 影片連結或 ID，即可在此直接播放。</span>';
      embedWrap.replaceChildren(msg);
    }

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    focusManager.open(trigger);
  }

  function closeVideo() {
    focusManager.close();
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    embedWrap.replaceChildren();
  }

  cards.forEach((card) => {
    card.addEventListener('click', () => {
      const videoId = (card.dataset.videoId || '').trim();
      const startSeconds = (card.dataset.videoStart || '').trim();
      const title = card.dataset.videoTitle || card.querySelector('.video-title')?.textContent || '';
      openVideo(videoId, title, startSeconds, card);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeVideo);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeVideo();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeVideo();
    }
  });
}

/* ==================================================
 * 9. 右側邊緣書籤頁籤＋側滑最新消息 (方案 B)
 * ================================================== */
function initNewsWidget() {
  const tab = document.getElementById('newsSideTab');
  const mobileBtn = document.getElementById('mobileNewsFab');
  const drawer = document.getElementById('newsSideDrawer');
  const backdrop = document.getElementById('newsSideBackdrop');
  const closeBtn = document.getElementById('newsSideClose');
  const badge = document.getElementById('mobileNewsBadge');

  if ((!tab && !mobileBtn) || !drawer) return;
  const focusManager = createFocusManager(drawer, closeBtn);
  drawer.inert = true;
  const newsVersion = drawer.dataset.newsVersion;
  const storageKey = 'csf-course-portal-news-seen-version';
  let seenVersion = null;
  try { seenVersion = localStorage.getItem(storageKey); } catch (_) { /* 無法儲存時仍可瀏覽消息 */ }

  function updateUnread(isUnread) {
    if (badge) badge.hidden = !isUnread;
    if (mobileBtn) mobileBtn.setAttribute('aria-label', isUnread ? '開啟最新消息與優惠，有未讀消息' : '開啟最新消息與優惠');
  }
  updateUnread(Boolean(newsVersion) && seenVersion !== newsVersion);

  function setOpen(open, trigger) {
    if (open && newsVersion) {
      updateUnread(false);
      try { localStorage.setItem(storageKey, newsVersion); } catch (_) { /* 本次瀏覽仍隱藏提示 */ }
    }
    if (!open) focusManager.close();
    if (tab) {
      tab.classList.toggle('is-open', open);
      tab.setAttribute('aria-expanded', String(open));
    }
    if (mobileBtn) {
      mobileBtn.classList.toggle('is-open', open);
      mobileBtn.setAttribute('aria-expanded', String(open));
    }
    drawer.classList.toggle('is-open', open);
    drawer.inert = !open;
    if (backdrop) backdrop.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) focusManager.open(trigger);
  }

  if (tab) tab.addEventListener('click', () => setOpen(true, tab));
  if (mobileBtn) mobileBtn.addEventListener('click', () => setOpen(true, mobileBtn));
  if (closeBtn) closeBtn.addEventListener('click', () => setOpen(false));
  if (backdrop) backdrop.addEventListener('click', () => setOpen(false));

  drawer.querySelectorAll('[data-news-close]').forEach((el) => {
    el.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      setOpen(false);
    }
  });
}
