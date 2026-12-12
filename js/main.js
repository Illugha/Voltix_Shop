/* Dynamic Voltix product page: reads ?id=... and merges VOLTIX_STORE + VOLTIX_DATA. */
(() => {
  'use strict';

  const S = window.VOLTIX_STORE;
  const D = window.VOLTIX_DATA;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  const esc = (str) =>
    String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const money = (n) =>
    '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  /* ---------- Resolve current product ---------- */
  const allProducts = S.getAllProducts();
  const byId = new Map(allProducts.map((p) => [p.id, p]));
  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get('id');
  const product = byId.get(requestedId) || byId.get(D.DEFAULT_PRODUCT_ID) || allProducts[0];

  function buildFallbackDetails(base) {
    const fallbackSpecs = Array.isArray(base.specs)
      ? base.specs.map((s, idx) => [`Highlight ${idx + 1}`, s])
      : [
          ['Brand', base.brandLabel || base.brand],
          ['Processor / Core', base.cpu || '—'],
          ['Graphics / Series', base.gpu || '—'],
          ['SKU', base.sku || base.id]
        ];
    return {
      category: 'Hardware & Tech',
      subcategory: base.brandLabel || base.brand,
      shortName: base.name,
      fullName: base.name,
      releaseBadge: base.badge || 'VOLTIX VERIFIED',
      qas: 12,
      specSubtitle: 'Verified hardware profile from the Voltix catalog.',
      gallery: [{ full: base.image, thumb: base.image, label: 'VIEW', alt: base.name }],
      facts: [
        ['BRAND', base.brand || 'VOLTIX'],
        ['RATING', `${base.rating} ★`],
        ['STATUS', base.stock ? 'In Stock' : 'Pre-order'],
        ['SKU', base.sku || 'VOLTIX']
      ],
      options: [],
      specs: fallbackSpecs,
      features: [
        ['Quality Check', 'Inspected and verified by Voltix hardware engineers'],
        ['Shipping', 'Fast insured dispatch with tracking']
      ],
      reviewsList: [
        ['Alex M.', 'Works fast right out of the box and arrived on time.']
      ],
      warranty: [
        ['Base Warranty', '1 year manufacturer warranty'],
        ['Returns', '30 days, zero restocking fee'],
        ['Support', '24/7 hardware hotline +1 800 892-VOLT']
      ],
      bundle: {
        discount: 35,
        addons: [
          { name: 'Logitech MX Master 3S Wireless', image: 'images/image4-home-recs.jpg', price: 99.99, oldPrice: 109.99 },
          { name: 'Keychron Q1 Pro Mechanical', image: 'images/image5-home-deals.jpg', price: 199, oldPrice: 229 }
        ]
      }
    };
  }

  const details = D.PRODUCTS[product.id] || buildFallbackDetails(product);
  const state = { qty: 1, activeTab: 0 };

  /* ---------- Toast + header ---------- */
  let toastTimer;
  function showToast(message) {
    const el = $('#toast');
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  function renderCartTotal() {
    $('#total').textContent = money(S.getCartTotal());
  }

  function syncWishAndCompare() {
    const favOn = S.getFavorites().includes(product.id);
    const favBtn = $('#fav');
    favBtn.classList.toggle('on', favOn);
    favBtn.textContent = favOn ? '♥' : '♡';
    favBtn.setAttribute('aria-pressed', String(favOn));

    const cmpOn = S.getComparison().includes(product.id);
    const cmpBtn = $('#cmp');
    cmpBtn.classList.toggle('is-cmp', cmpOn);
    cmpBtn.setAttribute('aria-pressed', String(cmpOn));
  }

  /* ---------- Price + options ---------- */
  function unitPrice() {
    const delta = $$('.choices .ch.on').reduce((sum, btn) => sum + Number(btn.dataset.delta || 0), 0);
    return Math.max(0, product.price + delta);
  }

  function renderPrice() {
    const price = unitPrice();
    $('#price').textContent = money(price);
    $('#mo').textContent = `$${Math.round(price / D.MONTHS)}/mo`;

    const mainBundlePrice = $('#fbt-main-price');
    if (mainBundlePrice) mainBundlePrice.textContent = money(price);

    const bundleBtn = $('[data-bundle-add]');
    if (bundleBtn && details.bundle) {
      const addons = details.bundle.addons || [];
      const addonsSale = addons.reduce((s, a) => s + a.price, 0);
      const addonsOrig = addons.reduce((s, a) => s + (a.oldPrice || a.price), 0);
      const bundleDiscount = details.bundle.discount || 0;
      const combined = Math.max(0, price + addonsSale - bundleDiscount);
      const combinedOld = (product.oldPrice > price ? product.oldPrice : price) + addonsOrig;

      const totalEl = $('#fbt-total');
      if (totalEl) totalEl.innerHTML = `${money(combined)}<s>${money(combinedOld)}</s>`;
      const okEl = $('#fbt-ok');
      if (okEl) okEl.textContent = `Instant ${money(combinedOld - combined).replace('.00', '')} off when purchased together`;
      bundleBtn.dataset.bundleAdd = String(combined);
    }
  }

  function renderOptions() {
    const optionsEl = $('#options');
    const groups = details.options || [];
    optionsEl.innerHTML = groups
      .map((group) => {
        const colClass = group.columns === 3 ? 'c3' : 'c2';
        return `
          <div class="opt">
            <div class="h">
              <span>${esc(group.title)}</span>
              ${group.dynamicHint ? `<em data-hint="${esc(group.key)}">${esc(group.hint)}</em>` : `<span>${esc(group.hint)}</span>`}
            </div>
            <div class="choices ${colClass}" data-group="${esc(group.key)}">
              ${group.choices
                .map(
                  (choice) => `
                  <button class="ch${choice.selected ? ' on' : ''}" type="button" data-delta="${choice.delta}" data-label="${esc(choice.label || choice.name)}">
                    ${esc(choice.name)}<small>${esc(choice.sub)}</small>
                  </button>`
                )
                .join('')}
            </div>
          </div>`;
      })
      .join('');

    $$('.choices', optionsEl).forEach((group) => {
      group.addEventListener('click', (e) => {
        const btn = e.target.closest('.ch');
        if (!btn) return;
        $$('.ch', group).forEach((b) => b.classList.remove('on'));
        btn.classList.add('on');
        const hintEl = $(`[data-hint="${group.dataset.group}"]`, optionsEl);
        if (hintEl && btn.dataset.label) hintEl.textContent = btn.dataset.label;
        renderPrice();
      });
    });
  }

  /* ---------- Header info, crumbs, gallery, facts ---------- */
  function renderOverview() {
    document.title = `VOLTIX – ${details.shortName || product.name}`;

    $('#crumbs-path').innerHTML =
      `<a href="../index.html">Home</a> / <a href="catalog.html">${esc(details.category)}</a> / ${esc(details.subcategory)} / <b class="current">${esc(details.shortName)}</b>`;
    $('#crumbs-sku').innerHTML =
      `SKU: ${esc(product.sku)} &nbsp; BRAND: <b>${esc(product.brandLabel || product.brand)}</b>`;

    $('#release-badge').textContent = details.releaseBadge || product.badge;

    const savings = Math.max(0, (product.oldPrice || product.price) - product.price);
    const saveBadge = $('#save-badge');
    const wasEl = $('#was-price');
    const saveTag = $('#save-tag');
    if (savings > 0) {
      saveBadge.hidden = false;
      saveBadge.textContent = `SAVE ${money(savings).replace('.00', '')}`;
      wasEl.hidden = false;
      wasEl.textContent = money(product.oldPrice);
      saveTag.hidden = false;
      saveTag.textContent = `SAVE ${money(savings)}`;
    } else {
      saveBadge.hidden = true;
      wasEl.hidden = true;
      saveTag.hidden = true;
    }

    const fullStars = Math.round(product.rating || 5);
    const starText = '★'.repeat(Math.min(5, fullStars)) + '☆'.repeat(Math.max(0, 5 - fullStars));
    $('#rate').innerHTML = `
      <span class="star">${starText}</span>
      <b>${esc(product.rating)}</b>
      <span>• ${esc(details.qas || 15)} Q&amp;As</span>`;

    const stockBadge = $('#stock-badge');
    stockBadge.textContent = `${product.tag}${product.stock ? ' • Ships Today' : ''}`;
    stockBadge.classList.toggle('preorder', !product.stock);

    $('#product-title').textContent = details.fullName || product.name;

    $('#facts').innerHTML = (details.facts || [])
      .map(([label, val]) => `<div class="fact"><small>${esc(label)}</small><b>${esc(val)}</b></div>`)
      .join('');
  }

  function initGallery() {
    const gallery = details.gallery && details.gallery.length
      ? details.gallery
      : [{ full: product.image, thumb: product.image, label: 'VIEW', alt: product.name }];

    const hero = $('#hero');
    const stage = $('.stage');
    hero.src = S.resolveImage(gallery[0].full);
    hero.alt = gallery[0].alt || product.name;

    $('#zoom').onclick = () => stage.classList.toggle('zoomed');

    const thumbsWrap = $('#thumbs');
    thumbsWrap.hidden = gallery.length <= 1;
    thumbsWrap.innerHTML = gallery
      .map(
        (img, i) => `
        <button class="thumb${i === 0 ? ' on' : ''}" type="button" data-full="${esc(S.resolveImage(img.full))}" data-alt="${esc(img.alt || product.name)}">
          <img src="${esc(S.resolveImage(img.thumb))}" alt="${esc(img.alt || product.name)}"><span>${esc(img.label)}</span>
        </button>`
      )
      .join('');

    const thumbs = $$('.thumb', thumbsWrap);
    thumbs.forEach((thumb) => {
      thumb.onclick = () => {
        thumbs.forEach((t) => t.classList.remove('on'));
        thumb.classList.add('on');
        hero.src = thumb.dataset.full;
        hero.alt = thumb.dataset.alt || product.name;
        stage.classList.remove('zoomed');
      };
    });
  }

  /* ---------- Tabs ---------- */
  function getTabsData() {
    return [
      {
        label: 'Technical Specifications',
        title: 'Comprehensive Hardware Matrix',
        sub: details.specSubtitle || 'Factory certified technical profile.',
        action: '⇩ Download Spec PDF (1.4 MB)',
        rows: details.specs || []
      },
      {
        label: 'Features & Tech',
        title: 'Features & Tech',
        sub: 'Engineered highlights and platform capabilities.',
        rows: details.features || []
      },
      {
        label: 'Verified Reviews',
        title: 'Verified Reviews',
        sub: `Average rating ${product.rating} out of 5 from verified buyers.`,
        rows: details.reviewsList || []
      },
      {
        label: 'Warranty & Support',
        title: 'Warranty & Support',
        sub: 'Coverage and support options for this product.',
        rows: details.warranty || []
      }
    ];
  }

  function renderTab(index) {
    const tabs = getTabsData();
    const tab = tabs[index] || tabs[0];
    state.activeTab = index;
    const action = tab.action ? `<button class="dl" type="button" data-demo="Spec sheet PDF download is a demo here">${esc(tab.action)}</button>` : '';

    $('#panel').innerHTML = `
      <div class="phead">
        <div><h2>${esc(tab.title)}</h2><p class="sub">${esc(tab.sub)}</p></div>
        ${action}
      </div>
      <div class="matrix">
        ${tab.rows.map(([label, value]) => `<div class="sp"><span>${esc(label)}</span><b>${esc(value)}</b></div>`).join('')}
      </div>`;

    $$('.tab').forEach((el, i) => el.classList.toggle('on', i === index));
  }

  function initTabs() {
    const tabs = getTabsData();
    $('#tabs').innerHTML = tabs
      .map((t, i) => `<button class="tab${i === 0 ? ' on' : ''}" type="button" data-tab="${i}">${esc(t.label)}</button>`)
      .join('');
    $$('.tab').forEach((el) => (el.onclick = () => renderTab(Number(el.dataset.tab))));
    renderTab(0);

    const reviewsLink = $('[data-open-reviews]');
    if (reviewsLink) {
      reviewsLink.addEventListener('click', () => renderTab(2));
    }
  }

  /* ---------- Frequently Bought Together ---------- */
  function initBundle() {
    const bundle = details.bundle || { discount: 35, addons: [] };
    const addons = bundle.addons || [];
    const totalAddonSavings = addons.reduce((sum, a) => sum + Math.max(0, (a.oldPrice || a.price) - a.price), 0) + (bundle.discount || 0);

    $('#fbt-save-top').textContent = `Bundle Savings: Save Extra ${money(totalAddonSavings)}`;

    $('#bund').innerHTML = `
      <div class="it">
        <span class="main">MAIN ITEM</span>
        <div class="pic"><img src="${esc(S.resolveImage(product.image))}" alt="${esc(details.shortName)}"></div>
        <div class="t">${esc(details.shortName)}</div>
        <div class="p p--accent" id="fbt-main-price">${money(unitPrice())}</div>
      </div>
      ${addons
        .map(
          (addon) => `
          <span class="plus">+</span>
          <div class="it">
            <div class="pic${addon.whiteBg ? ' pic--backpack' : ''}">
              <img src="${esc(S.resolveImage(addon.image))}" alt="${esc(addon.name)}">
            </div>
            <div class="t">${esc(addon.name)}</div>
            <div class="p">${money(addon.price)}${addon.oldPrice > addon.price ? `<s>${money(addon.oldPrice)}</s>` : ''}</div>
          </div>`
        )
        .join('')}
      <div class="sum">
        <div class="lbl">Combined ${addons.length + 1}-Item Price:</div>
        <div class="tt" id="fbt-total"></div>
        <div class="ok" id="fbt-ok"></div>
        <button class="add" type="button" data-bundle-add="0">Add All ${addons.length + 1} to Cart</button>
      </div>`;

    renderPrice();

    $('[data-bundle-add]').onclick = () => {
      S.addToCart(product.id, 1, unitPrice());
      addons.forEach((addon) => {
        const match = allProducts.find((p) => p.image === addon.image);
        if (match && match.id !== product.id) {
          S.addToCart(match.id, 1);
        } else if (!match) {
          S.addToCart(`addon-${S.slug(addon.name)}`, 1, addon.price);
        }
      });
      renderCartTotal();
      showToast(`${addons.length + 1} bundle items added to cart`);
    };
  }

  /* ---------- Purchase buttons ---------- */
  function initPurchase() {
    const qtyEl = $('#qty');
    const setQty = (n) => {
      state.qty = Math.min(9, Math.max(1, n));
      qtyEl.textContent = state.qty;
    };

    $('#qty-minus').onclick = () => setQty(state.qty - 1);
    $('#qty-plus').onclick = () => setQty(state.qty + 1);

    $('#add').onclick = () => {
      S.addToCart(product.id, state.qty, unitPrice());
      renderCartTotal();
      showToast(`${details.shortName} added to cart`);
    };

    $('#one-click').onclick = () => showToast('1-Click checkout is a demo here');

    $('#fav').onclick = () => {
      const { added } = S.toggleFavorite(product.id);
      syncWishAndCompare();
      showToast(added ? 'Added to favorites' : 'Removed from favorites');
    };

    $('#cmp').onclick = () => {
      const { added } = S.toggleComparison(product.id);
      syncWishAndCompare();
      showToast(added ? 'Added to comparison' : 'Removed from comparison');
    };
  }

  /* ---------- Alternative products ---------- */
  function initAlternatives() {
    const sameSource = allProducts.filter((p) => p.id !== product.id && p.source === product.source);
    const otherSource = allProducts.filter((p) => p.id !== product.id && p.source !== product.source);
    const alternatives = [...sameSource, ...otherSource].slice(0, 4);

    $('#grid').innerHTML = alternatives
      .map((alt) => {
        const href = S.getProductUrl(alt.id);
        return `
        <article class="card pc">
          <a class="pic" href="${href}" aria-label="View ${esc(alt.name)}">
            <img src="${esc(S.resolveImage(alt.image))}" alt="${esc(alt.name)}">
            <i>${esc(alt.gpu && alt.gpu !== '—' ? alt.gpu : alt.badge)}</i>
          </a>
          <div class="br">${esc(alt.brandLabel || alt.brand)}</div>
          <h3><a href="${href}">${esc(alt.name)}</a></h3>
          <div class="r"><span class="star">★</span> ${esc(alt.rating)}</div>
          <div class="f">
            <span>${money(alt.price).replace('.00', '')}</span>
            <button type="button" data-alt-id="${esc(alt.id)}" aria-label="Add ${esc(alt.name)} to cart">🛒︎</button>
          </div>
        </article>`;
      })
      .join('');

    $$('#grid button[data-alt-id]').forEach((btn) => {
      btn.onclick = () => {
        const alt = byId.get(btn.dataset.altId);
        if (!alt) return;
        S.addToCart(alt.id, 1);
        renderCartTotal();
        showToast(`${alt.name.split(' ').slice(0, 4).join(' ')} added to cart`);
      };
    });
  }

  /* ---------- Demo buttons + Newsletter ---------- */
  function initDemoButtons() {
    document.addEventListener('click', (e) => {
      const demo = e.target.closest('[data-demo]');
      if (demo) showToast(demo.dataset.demo);
    });
  }

  function initNewsletter() {
    $('#subscribe').onsubmit = (e) => {
      e.preventDefault();
      showToast('Check your inbox for the $20 code');
      e.target.reset();
    };
  }

  window.addEventListener('storage', (event) => {
    if (!Object.values(S.KEYS).includes(event.key)) return;
    renderCartTotal();
    syncWishAndCompare();
  });

  /* ---------- Init ---------- */
  renderOverview();
  initGallery();
  renderOptions();
  initTabs();
  initBundle();
  initPurchase();
  initAlternatives();
  initDemoButtons();
  initNewsletter();
  renderCartTotal();
  syncWishAndCompare();
})();
