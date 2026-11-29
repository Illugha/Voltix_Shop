/* Voltix product page: behaviour only. Content lives in js/data.js. */
(() => {
  'use strict';

  const { BASE_PRICE, START_CART, MONTHS, SPECS, TABS, ALTERNATIVES } = window.VOLTIX_DATA;

  /* ---------- Helpers ---------- */
  const $  = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  const money = (n) =>
    '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const state = { cart: START_CART, qty: 1 };

  /* ---------- Toast + cart ---------- */
  let toastTimer;
  function showToast(message) {
    const el = $('#toast');
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  function addToCart(amount, message = 'Added to cart') {
    state.cart += amount;
    $('#total').textContent = money(state.cart);
    showToast(message);
  }

  /* ---------- Price and options ---------- */
  function unitPrice() {
    const delta = $$('.choices .on').reduce((sum, btn) => sum + Number(btn.dataset.delta), 0);
    return BASE_PRICE + delta;
  }

  function renderPrice() {
    const price = unitPrice();
    $('#price').textContent = money(price);
    $('#mo').textContent = `$${Math.round(price / MONTHS)}/mo`;
  }

  function initOptions() {
    $$('.choices').forEach((group) => {
      group.addEventListener('click', (e) => {
        const btn = e.target.closest('.ch');
        if (!btn) return;
        $$('.ch', group).forEach((b) => b.classList.remove('on'));
        btn.classList.add('on');
        if (group.dataset.group === 'gpu') $('#gl').textContent = btn.dataset.label;
        renderPrice();
      });
    });
  }

  /* ---------- Quantity and buy buttons ---------- */
  function initPurchase() {
    const qtyEl = $('#qty');
    const setQty = (n) => { state.qty = Math.min(9, Math.max(1, n)); qtyEl.textContent = state.qty; };

    $('#qty-minus').onclick = () => setQty(state.qty - 1);
    $('#qty-plus').onclick  = () => setQty(state.qty + 1);
    $('#add').onclick       = () => addToCart(unitPrice() * state.qty);
    $('#one-click').onclick = () => showToast('1-Click checkout is a demo here');

    $('#fav').onclick = (e) => {
      const btn = e.currentTarget;
      const on = btn.classList.toggle('on');
      btn.textContent = on ? '♥' : '♡';
    };

    $('[data-add]').onclick = (e) =>
      addToCart(Number(e.currentTarget.dataset.add), '3 items added to cart');
  }

  /* ---------- Placeholder buttons (no feature yet): show a short message ---------- */
  function initDemoButtons() {
    $$('[data-demo]').forEach((el) => el.addEventListener('click', () => showToast(el.dataset.demo)));
  }

  /* ---------- Gallery ---------- */
  function initGallery() {
    const hero = $('#hero');
    const stage = $('.stage');
    $('#zoom').onclick = () => stage.classList.toggle('zoomed');
    const thumbs = $$('.thumb');
    thumbs.forEach((thumb) => {
      thumb.onclick = () => {
        thumbs.forEach((t) => t.classList.remove('on'));
        thumb.classList.add('on');
        hero.src = thumb.dataset.full;
        stage.classList.remove('zoomed');
      };
    });
  }

  /* ---------- Tabs ---------- */
  function renderTab(index) {
    const tab = TABS[index];
    const rows = tab.rows === 'SPECS' ? SPECS : tab.rows;
    const action = tab.action ? `<span class="dl">${tab.action}</span>` : '';

    $('#panel').innerHTML = `
      <div class="phead">
        <div><h2>${tab.title}</h2><p class="sub">${tab.sub}</p></div>
        ${action}
      </div>
      <div class="matrix">
        ${rows.map(([label, value]) => `<div class="sp"><span>${label}</span><b>${value}</b></div>`).join('')}
      </div>`;

    $$('.tab').forEach((el, i) => el.classList.toggle('on', i === index));
  }

  function initTabs() {
    $('#tabs').innerHTML = TABS
      .map((t, i) => `<button class="tab${i === 0 ? ' on' : ''}" data-tab="${i}">${t.label}</button>`)
      .join('');
    $$('.tab').forEach((el) => (el.onclick = () => renderTab(Number(el.dataset.tab))));
    renderTab(0);
  }

  /* ---------- Alternative products ---------- */
  function initAlternatives() {
    $('#grid').innerHTML = ALTERNATIVES.map(([brand, name, badge, rating, price, image]) => `
      <article class="card pc">
        <div class="pic">
          <img src="${image}" alt="${name}">
          <i>${badge}</i>
        </div>
        <div class="br">${brand}</div>
        <h3>${name}</h3>
        <div class="r"><span class="star">★</span> ${rating}</div>
        <div class="f">
          <span>${money(price).replace('.00', '')}</span>
          <button data-price="${price}" aria-label="Add to cart">🛒︎</button>
        </div>
      </article>`).join('');

    $$('#grid button').forEach((btn) => (btn.onclick = () => addToCart(Number(btn.dataset.price))));
  }

  /* ---------- Newsletter ---------- */
  function initNewsletter() {
    $('#subscribe').onsubmit = (e) => {
      e.preventDefault();
      showToast('Check your inbox for the $20 code');
      e.target.reset();
    };
  }

  /* ---------- Init ---------- */
  initOptions();
  initPurchase();
  initDemoButtons();
  initGallery();
  initTabs();
  initAlternatives();
  initNewsletter();
})();
