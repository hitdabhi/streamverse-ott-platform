/* localStorage-backed watchlist */
(function () {
  'use strict';
  const key = 'streamverse-watchlist';
  let items = [];
  try {
    items = JSON.parse(localStorage.getItem(key)) || [];
  } catch (error) {
    console.warn('STREAMVERSE could not read the saved watchlist.', error);
    items = [];
  }

  function save() {
    localStorage.setItem(key, JSON.stringify(items));
    updateCount();
  }

  function has(id) { return items.includes(id); }

  function toggle(id) {
    if (!id) return;
    if (has(id)) {
      items = items.filter(item => item !== id);
      window.StreamVerseApp.showToast('Removed from your watchlist.');
    } else {
      items.push(id);
      window.StreamVerseApp.showToast('Added to your watchlist.');
    }
    save();
    updateCards(id);
    if (document.body.dataset.page === 'watchlist') render();
  }

  function updateCount() {
    const count = document.getElementById('watchlist-count');
    if (count) count.textContent = items.length;
  }

  function updateCards(id) {
    document.querySelectorAll(`.movie-card[data-id="${id}"]`).forEach(card => {
      const button = card.querySelector('[data-action="watchlist"]');
      if (button) {
        button.classList.toggle('active', has(id));
        button.innerHTML = `<i class="fa-${has(id) ? 'solid' : 'regular'} fa-bookmark"></i>`;
      }
    });
  }

  function render() {
    const root = document.getElementById('watchlist-grid');
    if (!root) return;
    const list = window.StreamVerseData.all.filter(item => has(item.id));
    if (!list.length) {
      root.innerHTML = `<div class="empty-watchlist"><i class="fa-solid fa-bookmark"></i><h2>Your watchlist is ready for a story</h2><p>Add movies and series from any card to find them here later.</p><a class="primary-button" href="movies.html">Explore Movies</a></div>`;
      return;
    }
    root.innerHTML = list.map(window.StreamVerseApp.cardMarkup).join('');
  }

  function init() {
    updateCount();
    if (document.body.dataset.page === 'watchlist') render();
  }

  window.StreamVerseWatchlist = { has, toggle, render };
  document.addEventListener('DOMContentLoaded', init);
})();
