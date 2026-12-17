/* Shared layout, rendering and interaction controller */
(function () {
  'use strict';

  const data = window.StreamVerseData;
  const page = document.body.dataset.page;

  const headerMarkup = `
    <header class="site-header" id="site-header">
      <a class="brand" href="index.html" aria-label="STREAMVERSE home"><span class="brand-mark">S</span><span>STREAM<span>VERSE</span></span></a>
      <nav class="desktop-nav" aria-label="Primary navigation">
        <a href="index.html" data-nav="home">Home</a><a href="movies.html" data-nav="movies">Movies</a>
        <a href="series.html" data-nav="series">TV Shows</a><a href="series.html" data-nav="web">Web Series</a>
        <a href="live-tv.html" data-nav="live">Live TV</a><a href="live-tv.html" data-nav="sports">Sports</a>
      </nav>
      <div class="header-actions">
        <button class="icon-button" id="open-search" aria-label="Search"><i class="fa-solid fa-magnifying-glass"></i></button>
        <a class="icon-button" href="watchlist.html" aria-label="Watchlist"><i class="fa-solid fa-bookmark"></i><span id="watchlist-count" class="count-badge">0</span></a>
        <button class="icon-button notification-button" aria-label="Notifications"><i class="fa-solid fa-bell"></i><span class="notification-dot"></span></button>
        <div class="profile-wrap"><button class="profile-button" id="profile-button" aria-label="Profile menu"><span>SV</span><i class="fa-solid fa-chevron-down"></i></button>
          <div class="profile-dropdown" id="profile-dropdown">
            <div class="profile-summary"><span>Guest Viewer</span><small>Demo profile</small></div>
              <button id="profile-info"><i class="fa-solid fa-user"></i> My Profile</button>
            <a href="watchlist.html"><i class="fa-solid fa-bookmark"></i> My Watchlist</a>
            <button id="recent-watched"><i class="fa-solid fa-clock-rotate-left"></i> Recently Watched</button>
            <button id="settings-button"><i class="fa-solid fa-gears"></i> Settings</button>
            <button id="demo-auth"><i class="fa-solid fa-right-to-bracket"></i> Sign In</button>
          </div>
        </div>
        <button class="menu-toggle" id="menu-toggle" aria-label="Open menu"><span></span><span></span><span></span></button>
      </div>
    </header>
    <div class="mobile-drawer" id="mobile-drawer">
      <div class="drawer-top"><span class="brand"><span class="brand-mark">S</span><span>STREAM<span>VERSE</span></span></span><button id="close-menu" aria-label="Close menu"><i class="fa-solid fa-xmark"></i></button></div>
      <nav><a href="index.html">Home</a><a href="movies.html">Movies</a><a href="series.html">TV Shows</a><a href="series.html">Web Series</a><a href="live-tv.html">Live TV</a><a href="live-tv.html">Sports</a><a href="watchlist.html">My Watchlist</a></nav>
    </div><div class="drawer-backdrop" id="drawer-backdrop"></div>`;

  const footerMarkup = `
    <footer class="site-footer">
      <div class="footer-grid">
        <div><a class="brand footer-brand" href="index.html"><span class="brand-mark">S</span><span>STREAM<span>VERSE</span></span></a><p>Your universe of premium stories, live moments and unforgettable entertainment.</p><div class="socials"><a href="https://www.facebook.com" target="_blank" rel="noopener" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a><a href="https://www.instagram.com" target="_blank" rel="noopener" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a><a href="https://x.com" target="_blank" rel="noopener" aria-label="X"><i class="fa-brands fa-x-twitter"></i></a><a href="https://www.youtube.com" target="_blank" rel="noopener" aria-label="YouTube"><i class="fa-brands fa-youtube"></i></a></div></div>
        <div><h3>Explore</h3><a href="movies.html">Browse Movies</a><a href="series.html">Browse Series</a><a href="live-tv.html">Live TV</a><a href="watchlist.html">My Watchlist</a></div>
        <div><h3>About</h3><a href="index.html">About Us</a><a href="mailto:hello@streamverse.demo">Contact</a><a href="index.html">Privacy Policy</a><a href="index.html">Terms & Conditions</a></div>
        <div><h3>OTT Platforms</h3><p>Discover a curated, independent entertainment dashboard. STREAMVERSE is not affiliated with the platforms shown.</p></div>
      </div>
      <div class="footer-bottom"><span>© 2026 STREAMVERSE. Demo portfolio experience.</span><span class="footer-credit">Design by <strong>Hitesh Dabhi</strong></span></div>
    </footer>`;

  const modalMarkup = `
    <div class="modal-backdrop" id="modal-backdrop" aria-hidden="true">
      <article class="details-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button class="modal-close" id="modal-close" aria-label="Close details"><i class="fa-solid fa-xmark"></i></button>
        <div id="modal-content"></div>
      </article>
    </div>
    <div class="video-player" id="video-player" aria-hidden="true">
      <div class="video-player-top">
        <div><span class="eyebrow">STREAMVERSE Demo Playback</span><h2 id="video-player-title">Now Playing</h2></div>
        <button type="button" id="video-player-close" aria-label="Close video player"><i class="fa-solid fa-xmark"></i></button>
      </div>
      <video id="streamverse-video" controls playsinline preload="metadata" poster="">
        <source src="assets/videos/demo.mp4" type="video/mp4">
        Your browser does not support HTML5 video playback.
      </video>
      <div class="video-player-note"><i class="fa-solid fa-circle-info"></i><span>Demo playback uses a locally stored, royalty-free sample video.</span></div>
    </div>`;

  const searchMarkup = `
    <div class="search-overlay" id="search-overlay-root" aria-hidden="true">
      <div class="search-top"><a class="brand" href="index.html"><span class="brand-mark">S</span><span>STREAM<span>VERSE</span></span></a><button id="close-search" aria-label="Close search"><i class="fa-solid fa-xmark"></i></button></div>
      <div class="search-box"><i class="fa-solid fa-magnifying-glass"></i><input id="global-search" type="search" placeholder="Search movies, actors, genres or platforms..." autocomplete="off"><button id="clear-search" aria-label="Clear search"><i class="fa-solid fa-xmark"></i></button></div>
      <div class="search-suggestions" id="search-suggestions"></div><div id="search-results" class="search-results"></div>
    </div>`;

  function injectLayout() {
    document.getElementById('app-header').innerHTML = headerMarkup;
    document.getElementById('app-footer').innerHTML = footerMarkup;
    document.getElementById('details-modal').innerHTML = modalMarkup;
    document.getElementById('search-overlay').innerHTML = searchMarkup;
  }

  function cardMarkup(item) {
    const watch = window.StreamVerseWatchlist && window.StreamVerseWatchlist.has(item.id);
    const meta = item.type === 'series' ? `${item.seasons} Seasons · ${item.episodes} Episodes` : `${item.year} · ${item.genre}`;
    return `<article class="movie-card" data-id="${item.id}" data-platform="${item.platform}" tabindex="0" data-aos="fade-up">
      <div class="card-media"><img src="${item.poster}" alt="${item.title}" loading="lazy"><span class="platform-badge">${item.platform}</span><div class="card-gradient"></div><div class="card-actions"><button class="card-watch" data-action="details" aria-label="View ${item.title}"><i class="fa-solid fa-play"></i></button><button class="card-save ${watch ? 'active' : ''}" data-action="watchlist" aria-label="Toggle watchlist"><i class="fa-${watch ? 'solid' : 'regular'} fa-bookmark"></i></button></div></div>
      <div class="card-info"><h3>${item.title}</h3><div><span>${meta}</span><span class="card-rating"><i class="fa-solid fa-star"></i>${item.rating}</span></div></div>
    </article>`;
  }

  function sliderSection(title, category, itemList) {
    const id = `slider-${category.toLowerCase().replace(/[^a-z]+/g, '-')}`;
    return `<section class="section-shell content-section" data-aos="fade-up"><div class="section-heading"><div><span class="eyebrow">Curated for you</span><h2>${title}</h2></div><div class="slider-controls"><button class="slider-prev" data-target="${id}" aria-label="Previous"><i class="fa-solid fa-chevron-left"></i></button><button class="slider-next" data-target="${id}" aria-label="Next"><i class="fa-solid fa-chevron-right"></i></button></div></div><div id="${id}" class="swiper movie-swiper"><div class="swiper-wrapper">${itemList.map(item => `<div class="swiper-slide">${cardMarkup(item)}</div>`).join('')}</div></div></section>`;
  }

  function renderHome() {
    const root = document.getElementById('home-sections');
    const sections = [
      ['Trending Now', 'Trending Now'], ['Popular Movies', 'Popular Movies'], ['Top Rated', 'Top Rated'],
      ['New Releases', 'New Releases'], ['Bollywood Hits', 'Bollywood Hits'], ['Hollywood Movies', 'Hollywood Movies'],
      ['Gujarati Movies', 'Gujarati Movies'], ['South Indian Movies', 'South Indian Movies'],
      ['Action & Adventure', 'Action & Adventure'], ['Comedy', 'Comedy'], ['Thriller & Mystery', 'Thriller & Mystery'],
      ['Romantic Movies', 'Romantic Movies'], ['Family Entertainment', 'Family Entertainment']
    ];
    root.innerHTML = sections.map(([title, category]) => {
      const list = data.movies.filter(item => item.category.includes(category));
      return sliderSection(title, category, list);
    }).join('');
    root.querySelectorAll('.card-media').forEach(media => media.classList.add('skeleton'));
    setTimeout(() => root.querySelectorAll('.card-media').forEach(media => media.classList.remove('skeleton')), 650);
    renderPlatforms();
  }

  function renderPlatforms() {
    const root = document.querySelector('#platform-carousel .swiper-wrapper');
    root.innerHTML = data.platforms.map(platform => `<div class="swiper-slide"><button type="button" class="platform-card" data-platform="${platform.name}" style="--platform-color:${platform.color}"><span class="platform-logo"><img src="${platform.logo}" alt="${platform.name} logo" loading="lazy"></span><strong>${platform.name}</strong><span>Explore now <i class="fa-solid fa-arrow-right"></i></span></button></div>`).join('');
  }

  function renderHero() {
    const featured = data.movies.slice(0, 4);
    const hero = document.getElementById('hero');
    hero.innerHTML = `<div class="hero-slider">${featured.map((item, index) => `<article class="hero-slide ${index === 0 ? 'active' : ''}" data-index="${index}" style="--hero-image:url('${item.backdrop}')"><div class="hero-overlay"></div><div class="hero-content"><span class="eyebrow">STREAMVERSE Original Spotlight</span><h1>${item.title}</h1><div class="hero-meta"><span class="rating"><i class="fa-solid fa-star"></i>${item.rating}</span><span>${item.year}</span><span>${item.duration}</span><span>${item.genre}</span></div><p>${item.description}</p><div class="hero-buttons"><button class="primary-button" data-action="details" data-id="${item.id}"><i class="fa-solid fa-play"></i> Watch Now</button><button class="secondary-button" data-action="trailer" data-id="${item.id}"><i class="fa-solid fa-clapperboard"></i> Watch Trailer</button><button class="round-button" data-action="watchlist" data-id="${item.id}" aria-label="Add to watchlist"><i class="fa-regular fa-bookmark"></i></button></div></div></article>`).join('')}<div class="hero-controls"><button id="hero-prev" aria-label="Previous banner"><i class="fa-solid fa-chevron-left"></i></button><div id="hero-dots" class="hero-dots">${featured.map((_, i) => `<button class="${i === 0 ? 'active' : ''}" data-slide="${i}" aria-label="Banner ${i + 1}"></button>`).join('')}</div><button id="hero-next" aria-label="Next banner"><i class="fa-solid fa-chevron-right"></i></button></div></div>`;
    let current = 0;
    const change = next => {
      const slides = hero.querySelectorAll('.hero-slide');
      const dots = hero.querySelectorAll('.hero-dots button');
      slides[current].classList.remove('active'); dots[current].classList.remove('active');
      current = (next + slides.length) % slides.length;
      slides[current].classList.add('active'); dots[current].classList.add('active');
    };
    hero.querySelector('#hero-prev').addEventListener('click', () => change(current - 1));
    hero.querySelector('#hero-next').addEventListener('click', () => change(current + 1));
    hero.querySelectorAll('.hero-dots button').forEach(dot => dot.addEventListener('click', () => change(Number(dot.dataset.slide))));
    setInterval(() => change(current + 1), 7000);
  }

  function renderBrowse(type) {
    const root = document.getElementById(type === 'series' ? 'series-grid' : 'browse-grid');
    const filterRoot = document.getElementById(type === 'series' ? 'series-filters' : 'category-filters');
    const list = type === 'series' ? data.series : data.movies;
    const categories = type === 'series' ? ['All', 'Trending Web Series', 'Popular TV Shows', 'Recently Added', 'Top Rated Series'] : ['All', 'Trending Now', 'Popular Movies', 'Top Rated', 'New Releases', 'Bollywood Hits', 'Hollywood Movies', 'Gujarati Movies', 'South Indian Movies', 'Action & Adventure', 'Comedy', 'Thriller & Mystery', 'Romantic Movies', 'Family Entertainment'];
    filterRoot.innerHTML = categories.map((cat, i) => `<button class="${i === 0 ? 'active' : ''}" data-filter="${cat}">${cat}</button>`).join('');
    const draw = filter => root.innerHTML = list.filter(item => filter === 'All' || item.category.includes(filter)).map(cardMarkup).join('');
    draw('All');
    filterRoot.addEventListener('click', event => {
      const button = event.target.closest('[data-filter]');
      if (!button) return;
      filterRoot.querySelectorAll('button').forEach(b => b.classList.remove('active')); button.classList.add('active'); draw(button.dataset.filter);
    });
  }

  function renderLive() {
    const root = document.getElementById('live-grid');
    const filters = document.getElementById('live-filters');
    const categories = ['All', 'News', 'Sports', 'Entertainment', 'Music', 'Regional Channels'];
    filters.innerHTML = categories.map((cat, i) => `<button class="${i === 0 ? 'active' : ''}" data-filter="${cat}">${cat}</button>`).join('');
    const draw = filter => root.innerHTML = data.channels.filter(c => filter === 'All' || c.category === filter).map(channel => `<article class="channel-card" data-aos="fade-up"><div class="channel-logo" style="--channel-color:${channel.color}">${channel.logo}</div><div><span class="live-label"><i></i> LIVE</span><h3>${channel.name}</h3><p>${channel.program}</p><small>${channel.category}</small></div><button class="channel-play" aria-label="Preview ${channel.name}"><i class="fa-solid fa-play"></i></button></article>`).join('');
    draw('All');
    filters.addEventListener('click', event => {
      const button = event.target.closest('[data-filter]'); if (!button) return;
      filters.querySelectorAll('button').forEach(b => b.classList.remove('active')); button.classList.add('active'); draw(button.dataset.filter);
    });
  }

  function openDetails(id) {
    const item = data.all.find(entry => entry.id === id); if (!item) return;
    const modal = document.getElementById('modal-backdrop');
    const content = document.getElementById('modal-content');
    const isSeries = item.type === 'series';
    content.innerHTML = `<div class="modal-hero" style="--modal-image:url('${item.backdrop}')"><div class="modal-hero-overlay"></div><div class="modal-title"><span class="eyebrow">${item.platform} · ${item.genre}</span><h2 id="modal-title">${item.title}</h2><div class="modal-meta"><span><i class="fa-solid fa-star"></i>${item.rating}</span><span>${item.year}</span><span>${isSeries ? `${item.seasons} Seasons · ${item.episodes} Episodes` : item.duration}</span></div></div></div><div class="modal-body"><div class="modal-main"><p>${item.description}</p><div class="modal-buttons"><button class="primary-button" data-modal-action="watch" data-id="${item.id}"><i class="fa-solid fa-play"></i> Watch Now</button><button class="secondary-button" data-modal-action="trailer" data-id="${item.id}"><i class="fa-solid fa-clapperboard"></i> Trailer</button><button class="secondary-button" data-modal-action="watchlist" data-id="${item.id}"><i class="fa-regular fa-bookmark"></i> Watchlist</button></div></div><div class="modal-facts"><dl><dt>Cast</dt><dd>${item.cast.join(', ')}</dd><dt>Director</dt><dd>${item.director}</dd><dt>Release</dt><dd>${item.releaseDate}</dd><dt>Platform</dt><dd>${item.platform}</dd></dl></div></div>`;
    modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false'); document.body.classList.add('modal-open');
  }

  function closeDetails() {
    const modal = document.getElementById('modal-backdrop');
    modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); document.body.classList.remove('modal-open');
  }

  function openPlayer(id) {
    const item = data.all.find(entry => entry.id === id);
    if (!item) return;
    const player = document.getElementById('video-player');
    const video = document.getElementById('streamverse-video');
    document.getElementById('video-player-title').textContent = item.title;
    video.poster = item.backdrop;
    video.load();
    player.classList.add('open');
    player.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    video.play().catch(error => {
      console.warn('STREAMVERSE autoplay was blocked.', error);
      showToast('Press play to start the demo video.');
    });
  }

  function closePlayer() {
    const player = document.getElementById('video-player');
    const video = document.getElementById('streamverse-video');
    video.pause();
    player.classList.remove('open');
    player.setAttribute('aria-hidden', 'true');
    if (!document.getElementById('modal-backdrop').classList.contains('open')) {
      document.body.classList.remove('modal-open');
    }
  }

  function showToast(message) {
    const toast = document.createElement('div'); toast.className = 'toast'; toast.innerHTML = `<i class="fa-solid fa-circle-check"></i><span>${message}</span>`;
    document.getElementById('toast-container').appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 300); }, 2800);
  }

  function bindGlobalEvents() {
    document.addEventListener('click', event => {
      const card = event.target.closest('.movie-card');
      const action = event.target.closest('[data-action]') || event.target.closest('[data-modal-action]');
      if (card && !action) openDetails(card.dataset.id);
      if (action && action.dataset.action === 'details') openDetails(action.dataset.id || card.dataset.id);
      if (action && action.dataset.action === 'watchlist') window.StreamVerseWatchlist.toggle(action.dataset.id || card.dataset.id);
      if (action && action.dataset.modalAction === 'watchlist') window.StreamVerseWatchlist.toggle(action.dataset.id);
      if (action && (action.dataset.action === 'trailer' || action.dataset.modalAction === 'trailer')) showToast('Trailer preview is a demo interaction.');
      if (action && action.dataset.modalAction === 'watch') openPlayer(action.dataset.id);
      if (event.target.closest('#video-player-close')) closePlayer();
      if (event.target === document.getElementById('video-player')) closePlayer();
      if (event.target.closest('#modal-close') || event.target === document.getElementById('modal-backdrop')) closeDetails();
      if (event.target.closest('#open-search')) window.StreamVerseSearch.open();
      if (event.target.closest('#close-search')) window.StreamVerseSearch.close();
      if (event.target.closest('#menu-toggle')) document.body.classList.add('menu-open');
      if (event.target.closest('#close-menu') || event.target.closest('#drawer-backdrop')) document.body.classList.remove('menu-open');
      if (event.target.closest('#profile-button')) document.getElementById('profile-dropdown').classList.toggle('open');
      if (event.target.closest('#demo-auth')) {
        const auth = event.target.closest('#demo-auth');
        const signedIn = auth.dataset.signedIn === 'true';
        auth.dataset.signedIn = String(!signedIn);
        auth.innerHTML = `<i class="fa-solid fa-${signedIn ? 'right-to-bracket' : 'right-from-bracket'}"></i> ${signedIn ? 'Sign In' : 'Sign Out'}`;
        showToast(signedIn ? 'Demo sign-out complete.' : 'Demo sign-in complete.');
      }
      if (event.target.closest('#profile-info')) showToast('Your demo profile is ready.');
      if (event.target.closest('#settings-button')) showToast('Settings are ready for your profile.');
      if (event.target.closest('#recent-watched')) showToast('Recently watched is empty in this demo.');
      if (event.target.closest('.notification-button')) showToast('You are all caught up.');
      if (event.target.closest('.channel-play')) showToast('Live channel preview is a demo interaction.');
      const platform = event.target.closest('.platform-card');
      if (platform) {
        const name = platform.dataset.platform;
        document.querySelectorAll('.platform-card').forEach(c => c.classList.remove('active'));
        platform.classList.add('active');
        document.querySelectorAll('.content-section').forEach(section => {
          section.querySelectorAll('.movie-card').forEach(card => card.closest('.swiper-slide').style.display = card.dataset.platform === name ? '' : 'none');
        });
        showToast(`Showing content from ${name}`);
      }
      if (event.target.closest('#clear-platform-filter')) {
        document.querySelectorAll('.platform-card').forEach(c => c.classList.remove('active'));
        document.querySelectorAll('.swiper-slide').forEach(slide => slide.style.display = '');
        showToast('All platforms are visible.');
      }
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        if (document.getElementById('video-player').classList.contains('open')) closePlayer();
        else closeDetails();
        window.StreamVerseSearch.close();
        document.body.classList.remove('menu-open');
      }
    });
  }

  function init() {
    injectLayout();
    bindGlobalEvents();
    if (page === 'home') { renderHero(); renderHome(); }
    if (page === 'movies') renderBrowse('movies');
    if (page === 'series') renderBrowse('series');
    if (page === 'live') renderLive();
    const activeNav = page === 'web' ? 'series' : page;
    document.querySelectorAll(`[data-nav="${activeNav}"]`).forEach(a => a.classList.add('active'));
    window.addEventListener('scroll', () => {
      document.getElementById('site-header').classList.toggle('scrolled', window.scrollY > 30);
      const hero = document.getElementById('hero');
      if (hero) hero.style.setProperty('--hero-parallax', `${Math.min(window.scrollY * .12, 80)}px`);
    });
    const backTop = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => backTop.classList.toggle('visible', window.scrollY > 600));
    backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    if (window.AOS) window.AOS.init({ duration: 650, once: true, offset: 80 });
  }

  window.StreamVerseApp = { cardMarkup, openDetails, showToast, data };
  document.addEventListener('DOMContentLoaded', init);
})();
