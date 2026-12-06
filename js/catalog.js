(() => {
  'use strict';

  const products = [
    { id: 'asus-scar-16', brand: 'ASUS', brandLabel: 'ASUS ROG / TUF', name: 'ASUS ROG Strix SCAR 16 (2024) 16” QHD+ 240Hz Mini-LED, Intel Core i9-14900HX, RTX 4090', badge: 'TOP SALES', badgeTone: 'red', rating: 4.9, reviews: 187, price: 2399, oldPrice: 2899, image: '../images/hero.jpg', sku: 'ROG-16-990', stock: true, cpu: 'Intel', gpu: 'RTX 4090', tag: 'In Stock in Voltix Central Hub' },
    { id: 'lenovo-legion-7i', brand: 'Lenovo', brandLabel: 'Lenovo Legion', name: 'Lenovo Legion Pro 7i Gen 9 16” WQXGA 240Hz, Core i9-14900HX, RTX 4080', badge: 'CREDIT 0%', badgeTone: 'green', rating: 4.8, reviews: 112, price: 2949, oldPrice: 3299, image: '../images/thumb-lenovo.jpg', sku: 'LEGION-P7-4090', stock: true, cpu: 'Intel', gpu: 'RTX 4080', tag: 'In Stock (Only 4 units left)' },
    { id: 'razer-blade-16', brand: 'Razer', brandLabel: 'Razer', name: 'Razer Blade 16 Dual-Mode Mini-LED (4K 120Hz / FHD 240Hz), Core i9-14900HX', badge: 'HOT DEAL', badgeTone: 'red', rating: 4.7, reviews: 63, price: 3199, oldPrice: 3699, image: '../images/thumb-razer.jpg', sku: 'RZ-BLADE-16', stock: true, cpu: 'Intel', gpu: 'RTX 4090', tag: 'In Stock' },
    { id: 'asus-zephyrus-g16', brand: 'ASUS', brandLabel: 'ASUS ROG / TUF', name: 'ASUS ROG Zephyrus G16 (2024) 16” 2.5K 240Hz OLED, AMD Ryzen 9, RTX 4070', badge: 'OLED 2.5K', badgeTone: 'green', rating: 4.9, reviews: 95, price: 2199, oldPrice: 2499, image: '../images/thumb-front.jpg', sku: 'ROG-G16-OLED', stock: true, cpu: 'AMD', gpu: 'RTX 4070', tag: 'In Stock' },
    { id: 'msi-titan-18', brand: 'MSI', brandLabel: 'MSI', name: 'MSI Titan 18 HX A14VIG 18” 4K+ 120Hz Mini-LED, Intel Core i9-14900HX', badge: 'FLAGSHIP', badgeTone: 'red', rating: 4.9, reviews: 38, price: 4199, oldPrice: 4699, image: '../images/thumb-msi.jpg', sku: 'MSI-TITAN-18', stock: false, cpu: 'Intel', gpu: 'RTX 4090', tag: 'Pre-order' },
    { id: 'alienware-m16', brand: 'Alienware', brandLabel: 'Dell Alienware', name: 'Dell Alienware m16 R2 16” QHD+ 240Hz, Intel Core Ultra 9, RTX 4070', badge: 'STEALTH MODE', badgeTone: 'green', rating: 4.6, reviews: 74, price: 1999, oldPrice: 2299, image: '../images/thumb-alienware.jpg', sku: 'ALW-M16-R2', stock: true, cpu: 'Intel', gpu: 'RTX 4070', tag: 'In Stock' }
  ];

  const storage = {
    read(key, fallback) {
      try {
        const value = JSON.parse(localStorage.getItem(key));
        if (value === null) return fallback;
        if (Array.isArray(value)) return value;
        console.error(`Invalid saved data for ${key}; expected an array.`);
        return fallback;
      } catch (error) {
        console.error(`Unable to read ${key} from local storage.`, error);
        return fallback;
      }
    },
    write(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (error) {
        console.error(`Unable to save ${key} to local storage.`, error);
        showToast('Could not save your selection in this browser.');
      }
    }
  };
  const state = {
    favorites: new Set(storage.read('voltix-favorites', []).filter((id) => products.some((product) => product.id === id))),
    comparison: new Set(storage.read('voltix-comparison', []).filter((id) => products.some((product) => product.id === id))),
    cart: storage.read('voltix-cart', []).filter((item) =>
      item && products.some((product) => product.id === item.id) &&
      Number.isInteger(item.quantity) && item.quantity > 0),
    favoritesOnly: false,
    visibleCount: 6,
    minPrice: 0,
    maxPrice: 5000
  };
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const money = (amount) => `$${amount.toLocaleString('en-US')}`;
  let toastTimer;

  function showToast(message) {
    const toast = $('#toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  }

  function cartCount() {
    return state.cart.reduce((total, item) => total + item.quantity, 0);
  }

  function updateHeader() {
    $('#cart-count').textContent = `${cartCount()} ${cartCount() === 1 ? 'item' : 'items'}`;
    $('#favorite-count').textContent = state.favorites.size;
    $('#compare-count').textContent = state.comparison.size;
    $('#favorites-filter').classList.toggle('is-active', state.favoritesOnly);
  }

  function addToCart(product) {
    const item = state.cart.find((entry) => entry.id === product.id);
    if (item) item.quantity += 1;
    else state.cart.push({ id: product.id, quantity: 1 });
    storage.write('voltix-cart', state.cart);
    updateHeader();
    showToast(`${product.name.split(' ').slice(0, 4).join(' ')} added to cart`);
  }

  function filteredProducts() {
    const query = $('#search-input').value.trim().toLowerCase();
    const brands = $$('input[name="brand"]:checked').map((input) => input.value);
    const cpus = $$('input[name="cpu"]:checked').map((input) => input.value);
    const availability = $$('input[name="availability"]:checked').map((input) => input.value);
    let result = products.filter((product) => {
      const matchesQuery = !query || `${product.name} ${product.brand} ${product.gpu} ${product.cpu}`.toLowerCase().includes(query);
      return matchesQuery &&
        (!brands.length || brands.includes(product.brand)) &&
        (!cpus.length || cpus.includes(product.cpu)) &&
        (!availability.length || availability.some((option) =>
          option === 'stock' ? product.stock :
            option === 'preorder' ? !product.stock :
              option === 'delivery' ? product.stock : false)) &&
        product.price >= state.minPrice && product.price <= state.maxPrice &&
        (!state.favoritesOnly || state.favorites.has(product.id));
    });

    const sort = $('#sort-products').value;
    if (sort === 'price-low') result = result.sort((a, b) => a.price - b.price);
    if (sort === 'price-high') result = result.sort((a, b) => b.price - a.price);
    if (sort === 'rating') result = result.sort((a, b) => b.rating - a.rating);
    return result;
  }

  function renderProducts() {
    const result = filteredProducts();
    renderActiveFilters();
    $('#result-count').textContent = `(${result.length} ${result.length === 1 ? 'item' : 'items'})`;
    $('#product-grid').innerHTML = result.slice(0, state.visibleCount).map((product) => `
      <article class="catalog-product">
        <div class="product-badges"><span class="product-badge ${product.badgeTone}">${product.badge}</span>${product.oldPrice > product.price ? `<span class="product-discount">-${Math.round((1 - product.price / product.oldPrice) * 100)}%</span>` : ''}</div>
        <div class="product-actions">
          <button class="product-action${state.comparison.has(product.id) ? ' selected' : ''}" data-action="compare" data-id="${product.id}" type="button" aria-label="${state.comparison.has(product.id) ? 'Remove from comparison' : 'Add to comparison'}" aria-pressed="${state.comparison.has(product.id)}">⚖</button>
          <button class="product-action${state.favorites.has(product.id) ? ' selected favorite' : ''}" data-action="favorite" data-id="${product.id}" type="button" aria-label="${state.favorites.has(product.id) ? 'Remove from favorites' : 'Add to favorites'}" aria-pressed="${state.favorites.has(product.id)}">♡</button>
        </div>
        <a class="product-image" href="../index.html" aria-label="View ${product.name}">
          <img src="${product.image}" alt="${product.name}" loading="lazy">
        </a>
        <span class="product-sku">SKU: ${product.sku}</span>
        <p class="product-brand">${product.brandLabel}</p>
        <h2><a href="../index.html">${product.name}</a></h2>
        <div class="product-rating"><span class="star">★</span> ${product.rating} <small>(${product.reviews} reviews)</small></div>
        <p class="product-stock${product.stock ? '' : ' preorder'}"><span>●</span> ${product.tag}</p>
        <div class="product-price"><b>${money(product.price)}</b><del>${money(product.oldPrice)}</del><span>-${money(product.oldPrice - product.price)}</span></div>
        <p class="product-monthly">or ${money(Math.round(product.price / 20))}/mo for 20 mos</p>
        <button class="product-add" data-action="cart" data-id="${product.id}" type="button">♧ Add to Cart</button>
      </article>`).join('');
    $('#empty-state').hidden = result.length > 0;
    $('#show-more').hidden = result.length <= state.visibleCount;
    $('#compare-bar').hidden = state.comparison.size === 0;
    updateHeader();
    renderComparisonBar();
  }

  function renderActiveFilters() {
    const active = [];
    const query = $('#search-input').value.trim();
    const brands = $$('input[name="brand"]:checked').map((input) => input.value);
    const cpus = $$('input[name="cpu"]:checked').map((input) => input.value);
    const availability = $$('input[name="availability"]:checked').map((input) => input.parentElement.querySelector('span').textContent);
    if (query) active.push(`Search: ${query}`);
    active.push(...brands, ...cpus, ...availability);
    if (state.minPrice > 0 || state.maxPrice < 5000) active.push(`$${state.minPrice}–$${state.maxPrice}`);
    if (state.favoritesOnly) active.push('Favorites');
    $('#active-filters').innerHTML = active.length
      ? `<span class="active-label">APPLIED:</span>${active.map((label) => `<span class="filter-chip">${label}</span>`).join('')}<button id="clear-filters" type="button">Clear all filters</button>`
      : '';
  }

  function renderComparisonBar() {
    const selected = products.filter((product) => state.comparison.has(product.id));
    $('#compare-summary').textContent = `${selected.length} ${selected.length === 1 ? 'product' : 'products'} selected`;
    $('#compare-names').textContent = selected.map((product) => product.brand).join(' · ');
  }

  function renderComparison() {
    const selected = products.filter((product) => state.comparison.has(product.id));
    if (selected.length < 2) {
      showToast('Select at least two products to compare.');
      return;
    }
    $('#compare-table').innerHTML = `
      <table><thead><tr><th>Specifications</th>${selected.map((product) => `<th><img src="${product.image}" alt=""><span>${product.name}</span></th>`).join('')}</tr></thead>
      <tbody>
        <tr><th>Price</th>${selected.map((product) => `<td>${money(product.price)}</td>`).join('')}</tr>
        <tr><th>Brand</th>${selected.map((product) => `<td>${product.brandLabel}</td>`).join('')}</tr>
        <tr><th>Graphics</th>${selected.map((product) => `<td>${product.gpu}</td>`).join('')}</tr>
        <tr><th>Processor</th>${selected.map((product) => `<td>${product.cpu}</td>`).join('')}</tr>
        <tr><th>Rating</th>${selected.map((product) => `<td>★ ${product.rating} (${product.reviews} reviews)</td>`).join('')}</tr>
      </tbody></table>`;
    $('#compare-modal').hidden = false;
    $('#close-compare').focus();
  }

  function resetFilters() {
    $$('input[name="brand"], input[name="cpu"], input[name="availability"]').forEach((input) => { input.checked = false; });
    $('#search-input').value = '';
    $('#brand-search').value = '';
    $('#price-min').value = 0;
    $('#price-max').value = 5000;
    $('#sort-products').value = 'popular';
    state.minPrice = 0;
    state.maxPrice = 5000;
    state.favoritesOnly = false;
    state.visibleCount = 6;
    $$('.brand-options .filter-option').forEach((label) => { label.hidden = false; });
    renderProducts();
  }

  $('#product-grid').addEventListener('click', (event) => {
    const button = event.target.closest('button[data-action]');
    if (!button) return;
    const product = products.find((item) => item.id === button.dataset.id);
    if (!product) return;
    if (button.dataset.action === 'cart') addToCart(product);
    if (button.dataset.action === 'favorite') {
      if (state.favorites.has(product.id)) state.favorites.delete(product.id);
      else state.favorites.add(product.id);
      storage.write('voltix-favorites', [...state.favorites]);
      renderProducts();
      showToast(state.favorites.has(product.id) ? 'Added to favorites' : 'Removed from favorites');
    }
    if (button.dataset.action === 'compare') {
      if (state.comparison.has(product.id)) state.comparison.delete(product.id);
      else state.comparison.add(product.id);
      storage.write('voltix-comparison', [...state.comparison]);
      renderProducts();
      showToast(state.comparison.has(product.id) ? 'Added to comparison' : 'Removed from comparison');
    }
  });

  $('#catalog-search').addEventListener('submit', (event) => { event.preventDefault(); state.visibleCount = 6; renderProducts(); });
  $('#search-input').addEventListener('input', () => { state.visibleCount = 6; renderProducts(); });
  $('#sort-products').addEventListener('change', renderProducts);
  $$('input[name="brand"], input[name="cpu"], input[name="availability"]').forEach((input) => input.addEventListener('change', () => { state.visibleCount = 6; renderProducts(); }));
  $('#apply-price').addEventListener('click', () => {
    const min = Number($('#price-min').value);
    const max = Number($('#price-max').value);
    if (!Number.isFinite(min) || !Number.isFinite(max) || min < 0 || max < min) {
      showToast('Enter a valid price range.');
      return;
    }
    state.minPrice = min;
    state.maxPrice = max;
    state.visibleCount = 6;
    renderProducts();
  });
  $('#brand-search').addEventListener('input', (event) => {
    const query = event.target.value.trim().toLowerCase();
    $$('.brand-options .filter-option').forEach((label) => { label.hidden = !label.textContent.toLowerCase().includes(query); });
  });
  $('#show-more').addEventListener('click', () => { state.visibleCount += 6; renderProducts(); });
  $('#reset-filters').addEventListener('click', resetFilters);
  $('#active-filters').addEventListener('click', (event) => {
    if (event.target.closest('#clear-filters')) resetFilters();
  });
  $('#empty-reset').addEventListener('click', resetFilters);
  $('#favorites-filter').addEventListener('click', () => {
    state.favoritesOnly = !state.favoritesOnly;
    state.visibleCount = 6;
    renderProducts();
  });
  $('#compare-shortcut').addEventListener('click', () => {
    if (state.comparison.size < 2) showToast('Select at least two products to compare.');
    else renderComparison();
  });
  $('#open-compare').addEventListener('click', renderComparison);
  $('#clear-compare').addEventListener('click', () => {
    state.comparison.clear();
    storage.write('voltix-comparison', []);
    renderProducts();
  });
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

  renderProducts();
})();