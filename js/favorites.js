/* Favorites page logic. Uses window.VOLTIX_STORE from js/store.js. */
(() => {
  'use strict';

  const S = window.VOLTIX_STORE;
  const $ = (selector, root = document) => root.querySelector(selector);
  const money = (amount) =>
    '$' + amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/\.00$/, '');

  let toastTimer;
  function showToast(message) {
    const toast = $('#toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  }

  function getFavoriteProducts() {
    const all = S.getAllProducts();
    const byId = new Map(all.map((p) => [p.id, p]));
    const favIds = S.getFavorites();
    return favIds.map((id) => byId.get(id)).filter(Boolean);
  }

  function updateHeader() {
    const favCount = S.getFavorites().length;
    const cmpCount = S.getComparison().length;
    const cartCount = S.getCartCount();
    $('#favorite-count').textContent = favCount;
    $('#compare-count').textContent = cmpCount;
    $('#cart-count').textContent = `${cartCount} ${cartCount === 1 ? 'item' : 'items'}`;
  }

  function getFilteredAndSorted() {
    const query = $('#search-input').value.trim().toLowerCase();
    let list = getFavoriteProducts().filter((product) => {
      if (!query) return true;
      return `${product.name} ${product.brand} ${product.sku || ''} ${product.gpu || ''} ${product.cpu || ''}`
        .toLowerCase()
        .includes(query);
    });

    const sort = $('#fav-sort').value;
    if (sort === 'price-low') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'price-high') list = [...list].sort((a, b) => b.price - a.price);
    if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }

  function renderSummary(allFavs) {
    const summaryEl = $('#fav-summary');
    summaryEl.hidden = allFavs.length === 0;
    $('#fav-add-all').disabled = allFavs.length === 0;
    $('#fav-clear-all').disabled = allFavs.length === 0;
    if (!allFavs.length) return;

    const total = allFavs.reduce((sum, p) => sum + p.price, 0);
    const totalSavings = allFavs.reduce((sum, p) => sum + Math.max(0, (p.oldPrice || p.price) - p.price), 0);
    $('#fav-stat-count').textContent = allFavs.length;
    $('#fav-stat-total').textContent = money(total);
    $('#fav-stat-savings').textContent = money(totalSavings);
  }

  function renderComparisonModal() {
    const allById = new Map(S.getAllProducts().map((p) => [p.id, p]));
    const selected = S.getComparison().map((id) => allById.get(id)).filter(Boolean);
    if (selected.length < 2) {
      showToast('Select at least two products to compare.');
      return;
    }
    $('#compare-table').innerHTML = `
      <table><thead><tr><th>Specifications</th>${selected.map((p) => `<th><img src="${S.resolveImage(p.image)}" alt=""><span>${p.name}</span></th>`).join('')}</tr></thead>
      <tbody>
        <tr><th>Price</th>${selected.map((p) => `<td>${money(p.price)}</td>`).join('')}</tr>
        <tr><th>Brand</th>${selected.map((p) => `<td>${p.brandLabel || p.brand}</td>`).join('')}</tr>
        <tr><th>Graphics / Tag</th>${selected.map((p) => `<td>${p.gpu || '—'}</td>`).join('')}</tr>
        <tr><th>Specs / CPU</th>${selected.map((p) => `<td>${p.cpu || '—'}</td>`).join('')}</tr>
        <tr><th>Rating</th>${selected.map((p) => `<td>★ ${p.rating} (${p.reviews} reviews)</td>`).join('')}</tr>
      </tbody></table>`;
    $('#compare-modal').hidden = false;
    $('#close-compare').focus();
  }

  function renderFavorites() {
    const allFavs = getFavoriteProducts();
    const list = getFilteredAndSorted();
    const comparisonSet = new Set(S.getComparison());

    $('#fav-result-count').textContent = `(${allFavs.length} ${allFavs.length === 1 ? 'item' : 'items'})`;
    renderSummary(allFavs);

    $('#fav-grid').innerHTML = list.map((product) => {
      const hasDiscount = product.oldPrice && product.oldPrice > product.price;
      const discountPct = hasDiscount ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;
      const imgSrc = S.resolveImage(product.image);
      const itemLink = product.source === 'catalog' ? 'catalog.html' : '../index.html';
      const inCompare = comparisonSet.has(product.id);
      return `
        <article class="catalog-product">
          <div class="product-badges">
            <span class="product-badge ${product.badgeTone || ''}">${product.badge}</span>
            ${hasDiscount ? `<span class="product-discount">-${discountPct}%</span>` : ''}
          </div>
          <div class="product-actions">
            <button class="product-action${inCompare ? ' selected' : ''}" data-action="compare" data-id="${product.id}" type="button" aria-label="${inCompare ? 'Remove from comparison' : 'Add to comparison'}" aria-pressed="${inCompare}">⚖</button>
            <button class="product-action selected favorite" data-action="remove" data-id="${product.id}" type="button" aria-label="Remove from favorites" aria-pressed="true" title="Remove from favorites">♥</button>
          </div>
          <a class="product-image" href="${itemLink}" aria-label="View ${product.name}">
            <img src="${imgSrc}" alt="${product.name}" loading="lazy">
          </a>
          <span class="product-sku">SKU: ${product.sku}</span>
          <p class="product-brand">${product.brandLabel || product.brand}</p>
          <h2><a href="${itemLink}">${product.name}</a></h2>
          <div class="product-rating"><span class="star">★</span> ${product.rating} <small>(${product.reviews} reviews)</small></div>
          <p class="product-stock${product.stock ? '' : ' preorder'}"><span>●</span> ${product.tag}</p>
          <div class="product-price">
            <b>${money(product.price)}</b>
            ${hasDiscount ? `<del>${money(product.oldPrice)}</del><span>-${money(product.oldPrice - product.price)}</span>` : ''}
          </div>
          <p class="product-monthly">or ${money(Math.round(product.price / 20))}/mo for 20 mos</p>
          <button class="product-add" data-action="cart" data-id="${product.id}" type="button">🛒 Add to Cart</button>
        </article>`;
    }).join('');

    const isEmpty = list.length === 0;
    $('#fav-empty').hidden = !isEmpty;
    if (isEmpty && allFavs.length > 0) {
      $('#fav-empty-title').textContent = 'No matching favorites';
      $('#fav-empty-desc').textContent = 'Try clearing your search query to see all saved products.';
      $('#fav-reset-search').hidden = false;
    } else {
      $('#fav-empty-title').textContent = 'Your favorites list is empty';
      $('#fav-empty-desc').textContent = 'Save laptops and tech gear from the catalog or home page to compare and buy later.';
      $('#fav-reset-search').hidden = true;
    }

    updateHeader();
  }

  $('#fav-grid').addEventListener('click', (event) => {
    const button = event.target.closest('button[data-action]');
    if (!button) return;
    const id = button.dataset.id;
    const product = S.getAllProducts().find((p) => p.id === id);
    if (!product) return;

    if (button.dataset.action === 'remove') {
      S.toggleFavorite(id);
      renderFavorites();
      showToast('Removed from favorites');
    } else if (button.dataset.action === 'cart') {
      S.addToCart(id, 1);
      updateHeader();
      showToast(`${product.name.split(' ').slice(0, 4).join(' ')} added to cart`);
    } else if (button.dataset.action === 'compare') {
      const { added } = S.toggleComparison(id);
      renderFavorites();
      showToast(added ? 'Added to comparison' : 'Removed from comparison');
    }
  });

  $('#fav-search').addEventListener('submit', (event) => {
    event.preventDefault();
    renderFavorites();
  });
  $('#search-input').addEventListener('input', renderFavorites);
  $('#fav-sort').addEventListener('change', renderFavorites);

  $('#fav-add-all').addEventListener('click', () => {
    const favs = getFavoriteProducts();
    if (!favs.length) return;
    favs.forEach((p) => S.addToCart(p.id, 1));
    updateHeader();
    showToast(`${favs.length} ${favs.length === 1 ? 'item' : 'items'} added to cart`);
  });

  $('#fav-clear-all').addEventListener('click', () => {
    if (!S.getFavorites().length) return;
    S.clearFavorites();
    renderFavorites();
    showToast('Favorites cleared');
  });

  $('#fav-reset-search').addEventListener('click', () => {
    $('#search-input').value = '';
    renderFavorites();
  });

  $('#compare-shortcut').addEventListener('click', renderComparisonModal);
  $('#close-compare').addEventListener('click', () => { $('#compare-modal').hidden = true; });
  $('#compare-modal').addEventListener('click', (event) => {
    if (event.target === $('#compare-modal')) $('#compare-modal').hidden = true;
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') $('#compare-modal').hidden = true;
  });

  $('#subscribe').addEventListener('submit', (event) => {
    event.preventDefault();
    showToast('Check your inbox for the $20 code');
    event.target.reset();
  });

  window.addEventListener('storage', (event) => {
    if (Object.values(S.KEYS).includes(event.key)) renderFavorites();
  });

  renderFavorites();
})();

