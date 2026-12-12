/* Home page behaviour. Content lives in js/home-data.js. */
(() => {
  'use strict';

  const D = window.VOLTIX_HOME;
  const S = window.VOLTIX_STORE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const money = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const pad = (n) => String(n).padStart(2, '0');
  const tile = (g) => `style="--g1:${g[0]};--g2:${g[1]}"`;

  const state = { slide: 0 };

  /* ---------- Toast + header ---------- */
  let toastTimer;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg; el.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }
  function showOrderConfirmation() {
    const storedOrder = sessionStorage.getItem('voltix-order-confirmation');
    if (!storedOrder) return;

    sessionStorage.removeItem('voltix-order-confirmation');
    const items = JSON.parse(storedOrder);
    const list = $('#order-confirmation-items');
    items.forEach(({ title, qty }) => {
      const item = document.createElement('li');
      item.textContent = `${title} × ${qty}`;
      list.append(item);
    });

    $('#order-confirmation').hidden = false;
    $('#close-order-confirmation').focus();
  }
  function renderHeader() {
    $('#total').textContent = money(S.getCartTotal());
    $('#cart-count').textContent = S.getCartCount();
    $('#wish-count').textContent = S.getFavorites().length;
    $('#cmp-count').textContent = S.getComparison().length;
  }
  function syncFavoriteButtons() {
    const favs = new Set(S.getFavorites());
    $$('[data-fav]').forEach((btn) => {
      const on = favs.has(btn.dataset.fav);
      btn.classList.toggle('is-fav', on);
      btn.setAttribute('aria-pressed', String(on));
      btn.textContent = on ? '♥' : '♡';
      btn.setAttribute('aria-label', on ? 'Remove from favorites' : 'Add to favorites');
    });
  }
  function getComparedProducts() {
    const byId = new Map(S.getAllProducts().map((p) => [p.id, p]));
    return S.getComparison().map((id) => byId.get(id)).filter(Boolean);
  }
  function syncCompareUI() {
    const cmpIds = new Set(S.getComparison());
    $$('[data-cmp]').forEach((btn) => {
      const on = cmpIds.has(btn.dataset.cmp);
      btn.classList.toggle('is-cmp', on);
      btn.setAttribute('aria-pressed', String(on));
      btn.setAttribute('aria-label', on ? 'Remove from comparison' : 'Add to comparison');
    });
    const selected = getComparedProducts();
    const bar = $('#compare-bar');
    bar.hidden = selected.length === 0;
    $('#compare-summary').textContent = `${selected.length} ${selected.length === 1 ? 'product' : 'products'} selected`;
    $('#compare-names').textContent = selected.map((p) => p.name.split(' ').slice(0, 3).join(' ')).join(' · ');
  }
  function openCompareModal() {
    const selected = getComparedProducts();
    if (selected.length < 2) {
      toast('Select at least two products to compare.');
      return;
    }
    $('#compare-table').innerHTML = `
      <table>
        <thead>
          <tr>
            <th>Specifications</th>
            ${selected.map((p) => `<th><img src="${S.resolveImage(p.image)}" alt=""><span>${p.name}</span></th>`).join('')}
          </tr>
        </thead>
        <tbody>
          <tr><th>Price</th>${selected.map((p) => `<td>${money(p.price)}</td>`).join('')}</tr>
          <tr><th>Brand</th>${selected.map((p) => `<td>${p.brandLabel || p.brand}</td>`).join('')}</tr>
          <tr><th>Highlight</th>${selected.map((p) => `<td>${p.badge || p.gpu || '—'}</td>`).join('')}</tr>
          <tr><th>Specs</th>${selected.map((p) => `<td>${Array.isArray(p.specs) ? p.specs.join(' · ') : (p.cpu && p.cpu !== '—' ? `${p.cpu} · ${p.gpu}` : p.gpu || '—')}</td>`).join('')}</tr>
          <tr><th>Rating</th>${selected.map((p) => `<td>★ ${p.rating}</td>`).join('')}</tr>
        </tbody>
      </table>`;
    $('#compare-modal').hidden = false;
    $('#close-compare').focus();
  }
  function addToCart(price, id, msg = 'Added to cart') {
    if (id) S.addToCart(id, 1, price);
    renderHeader(); toast(msg);
  }

  /* ---------- Hero slider + countdown ---------- */
  function renderSlide(i) {
    const s = D.SLIDES[i];
    state.slide = i;
    $('#h-chip').textContent = s.chip;
    $('#h-eyebrow').textContent = s.eyebrow;
    $('#h-l1').textContent = s.l1;
    $('#h-l2').textContent = s.l2;
    $('#h-desc').textContent = s.desc;
    $('#h-price').textContent = money(s.price);
    $('#h-old').textContent = money(s.old);
    $('#h-save').textContent = s.save;
    $('#h-cta').textContent = s.cta;
    $('#h-cta').href = s.productId ? S.getProductUrl(s.productId) : 'pages/catalog.html';
    $('#hero').style.backgroundImage = `linear-gradient(90deg, #080d14 28%, transparent 85%), url("${s.image}")`;
    $('#hero').style.backgroundPosition = 'center';
    $('#hero').style.backgroundSize = 'cover';
    $$('#dots button').forEach((b, j) => b.classList.toggle('on', j === i));
  }

  function initHero() {
    $('#dots').innerHTML = D.SLIDES.map((_, i) => `<button aria-label="Slide ${i + 1}"></button>`).join('');
    $$('#dots button').forEach((b, i) => (b.onclick = () => renderSlide(i)));
    renderSlide(0);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInterval(() => renderSlide((state.slide + 1) % D.SLIDES.length), 7000);
    }

    const end = Date.now() + D.COUNTDOWN_SECONDS * 1000;
    const tick = () => {
      const s = Math.max(0, Math.round((end - Date.now()) / 1000));
      $('#timer').textContent = `${Math.floor(s / 3600)}h : ${pad(Math.floor(s / 60) % 60)}m : ${pad(s % 60)}s`;
    };
    tick(); setInterval(tick, 1000);
  }

  /* ---------- Deals carousel ---------- */
  function initDeals() {
    const favs = new Set(S.getFavorites());
    const cmps = new Set(S.getComparison());
    $('#deals').innerHTML += D.DEALS.map(([off, tag, name, rating, reviews, price, old, g, image], i) => {
      const id = `deal-${S.slug(name)}`;
      const href = S.getProductUrl(id);
      const isFav = favs.has(id);
      const isCmp = cmps.has(id);
      return `
      <article class="card d-card">
        <a class="tile" href="${href}" ${tile(g)} aria-label="View ${name}">
          <img src="${image}" alt="${name}" loading="lazy">
          <span class="d-off">-${off}%</span><span class="d-tag">${tag}</span>
        </a>
        <div class="d-meta"><span><span class="star">★</span> ${rating}</span><span class="in">In Stock</span></div>
        <h3><a href="${href}">${name}</a></h3>
        <div class="d-price">${money(price)}<s>${money(old)}</s></div>
        <div class="d-actions">
          <button class="d-add" data-i="${i}" type="button">Add to Cart</button>
          <button class="cmp-btn${isCmp ? ' is-cmp' : ''}" data-cmp="${id}" type="button" aria-pressed="${isCmp}" aria-label="${isCmp ? 'Remove from comparison' : 'Add to comparison'}" title="Compare">⚖</button>
          <button class="fav-btn${isFav ? ' is-fav' : ''}" data-fav="${id}" type="button" aria-pressed="${isFav}" aria-label="${isFav ? 'Remove from favorites' : 'Add to favorites'}" title="Favorite">${isFav ? '♥' : '♡'}</button>
        </div>
      </article>`;
    }).join('');

    $('#deals').addEventListener('click', (e) => {
      const cmpBtn = e.target.closest('[data-cmp]');
      if (cmpBtn) {
        const { added } = S.toggleComparison(cmpBtn.dataset.cmp);
        syncCompareUI();
        renderHeader();
        toast(added ? 'Added to comparison' : 'Removed from comparison');
        return;
      }
      const favBtn = e.target.closest('[data-fav]');
      if (favBtn) {
        const { added } = S.toggleFavorite(favBtn.dataset.fav);
        syncFavoriteButtons();
        renderHeader();
        toast(added ? 'Added to favorites' : 'Removed from favorites');
        return;
      }
      const b = e.target.closest('.d-add');
      if (b) {
        const deal = D.DEALS[b.dataset.i];
        addToCart(deal[5], `deal-${S.slug(deal[2])}`);
      }
    });

    const track = $('#deals');
    const step = () => track.querySelector('.d-card').offsetWidth + 16;
    $('#prev').onclick = () => track.scrollBy({ left: -step(), behavior: 'smooth' });
    $('#next').onclick = () => track.scrollBy({ left: step(), behavior: 'smooth' });
  }

  /* ---------- Recommended ---------- */
  function initRecs() {
    const favs = new Set(S.getFavorites());
    const cmps = new Set(S.getComparison());
    $('#recs').innerHTML = D.RECS.map(([chip, name, specs, price, old, g, image], i) => {
      const id = `rec-${S.slug(name)}`;
      const href = S.getProductUrl(id);
      const isFav = favs.has(id);
      const isCmp = cmps.has(id);
      return `
      <article class="card r-card">
        <a class="tile${image ? ' has-image' : ''}" href="${href}" ${tile(g)} aria-label="View ${name}">
          ${image ? `<img src="${image}" alt="${name}" loading="lazy">` : ''}
          <span class="r-chip">${chip}</span>
        </a>
        <div class="specs">${specs.map((s) => `<span>${s}</span>`).join('')}</div>
        <h3><a href="${href}">${name}</a></h3>
        <div class="r-foot">
          <div class="d-price">${money(price)}<s>${money(old)}</s></div>
          <div class="r-actions">
            <button class="cmp-btn${isCmp ? ' is-cmp' : ''}" data-cmp="${id}" type="button" aria-pressed="${isCmp}" aria-label="${isCmp ? 'Remove from comparison' : 'Add to comparison'}" title="Compare">⚖</button>
            <button class="fav-btn${isFav ? ' is-fav' : ''}" data-fav="${id}" type="button" aria-pressed="${isFav}" aria-label="${isFav ? 'Remove from favorites' : 'Add to favorites'}" title="Favorite">${isFav ? '♥' : '♡'}</button>
            <button class="r-cart" data-i="${i}" type="button" aria-label="Add to cart">🛒︎</button>
          </div>
        </div>
      </article>`;
    }).join('');
    $('#recs').addEventListener('click', (e) => {
      const cmpBtn = e.target.closest('[data-cmp]');
      if (cmpBtn) {
        const { added } = S.toggleComparison(cmpBtn.dataset.cmp);
        syncCompareUI();
        renderHeader();
        toast(added ? 'Added to comparison' : 'Removed from comparison');
        return;
      }
      const favBtn = e.target.closest('[data-fav]');
      if (favBtn) {
        const { added } = S.toggleFavorite(favBtn.dataset.fav);
        syncFavoriteButtons();
        renderHeader();
        toast(added ? 'Added to favorites' : 'Removed from favorites');
        return;
      }
      const b = e.target.closest('.r-cart');
      if (b) {
        const rec = D.RECS[b.dataset.i];
        addToCart(rec[3], `rec-${S.slug(rec[1])}`);
      }
    });
  }

  /* ---------- Small stuff ---------- */
  function initCompare() {
    $('#compare-shortcut').addEventListener('click', openCompareModal);
    $('#open-compare').addEventListener('click', openCompareModal);
    $('#clear-compare').addEventListener('click', () => {
      S.clearComparison();
      syncCompareUI();
      renderHeader();
      toast('Comparison cleared');
    });
    $('#close-compare').addEventListener('click', () => { $('#compare-modal').hidden = true; });
    $('#compare-modal').addEventListener('click', (e) => {
      if (e.target === $('#compare-modal')) $('#compare-modal').hidden = true;
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') $('#compare-modal').hidden = true;
    });
  }

  function initMisc() {
    $$('[data-demo]').forEach((el) => el.addEventListener('click', (e) => { e.preventDefault(); toast(el.dataset.demo); }));
    const subscribe = $('#subscribe');
    if (subscribe) {
      subscribe.onsubmit = (e) => { e.preventDefault(); toast('Check your inbox for the $20 code'); e.target.reset(); };
    }
    const orderConfirmation = $('#order-confirmation');
    const closeOrderConfirmation = () => { orderConfirmation.hidden = true; };
    $('#close-order-confirmation').addEventListener('click', closeOrderConfirmation);
    $('#order-confirmation-done').addEventListener('click', closeOrderConfirmation);
    orderConfirmation.addEventListener('click', (e) => {
      if (e.target === orderConfirmation) closeOrderConfirmation();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !orderConfirmation.hidden) closeOrderConfirmation();
    });
  }

  window.addEventListener('storage', (event) => {
    if (!Object.values(S.KEYS).includes(event.key)) return;
    syncFavoriteButtons();
    syncCompareUI();
    renderHeader();
  });

  initHero();
  initDeals();
  initRecs();
  initCompare();
  initMisc();
  showOrderConfirmation();
  syncCompareUI();
  renderHeader();
})();
