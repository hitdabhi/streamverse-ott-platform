/* Full frontend search overlay */
(function () {
  'use strict';
  const data = window.StreamVerseData;

  function open() {
    const overlay = document.getElementById('search-overlay-root');
    overlay.classList.add('open'); overlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('search-open');
    setTimeout(() => document.getElementById('global-search').focus(), 120);
  }

  function close() {
    const overlay = document.getElementById('search-overlay-root');
    overlay.classList.remove('open'); overlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('search-open');
  }

  function search(query) {
    const term = query.trim().toLowerCase();
    const results = document.getElementById('search-results');
    const suggestions = document.getElementById('search-suggestions');
    suggestions.innerHTML = '';
    if (!term) {
      results.innerHTML = `<div class="search-empty"><i class="fa-solid fa-wand-magic-sparkles"></i><h3>What are you in the mood for?</h3><p>Try a title, actor, genre or platform.</p></div>`;
      return;
    }
    const matches = data.all.filter(item =>
      [item.title, item.genre, item.platform, item.director, ...item.cast].join(' ').toLowerCase().includes(term)
    );
    if (!matches.length) {
      results.innerHTML = `<div class="search-empty"><i class="fa-solid fa-magnifying-glass"></i><h3>No matches found</h3><p>Try another title, actor, genre or platform.</p></div>`;
      return;
    }
    results.innerHTML = `<div class="search-result-heading"><span>${matches.length} result${matches.length === 1 ? '' : 's'} for “${query}”</span><button id="clear-search-results">Clear search</button></div><div class="content-grid">${matches.map(window.StreamVerseApp.cardMarkup).join('')}</div>`;
  }

  function bind() {
    const input = document.getElementById('global-search');
    const clear = document.getElementById('clear-search');
    input.addEventListener('input', () => search(input.value));
    clear.addEventListener('click', () => { input.value = ''; search(''); input.focus(); });
    document.getElementById('search-suggestions').addEventListener('click', event => {
      const suggestion = event.target.closest('[data-search]'); if (!suggestion) return;
      input.value = suggestion.dataset.search; search(input.value);
    });
    document.getElementById('search-results').addEventListener('click', event => {
      if (event.target.closest('#clear-search-results')) { input.value = ''; search(''); input.focus(); }
    });
    const popular = ['Sci-Fi', 'Thriller', 'Netflix', 'Romantic'];
    document.getElementById('search-suggestions').innerHTML = `<span>Popular:</span>${popular.map(term => `<button data-search="${term}">${term}</button>`).join('')}`;
    search('');
  }

  window.StreamVerseSearch = { open, close };
  document.addEventListener('DOMContentLoaded', bind);
})();
