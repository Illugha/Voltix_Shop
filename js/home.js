/* Home page behaviour. Content lives in js/home-data.js. */
(() => {
  'use strict';

  const D = window.VOLTIX_HOME;
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const money = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const pad = (n) => String(n).padStart(2, '0');
  const tile = (g) => `style="--g1:${g[0]};--g2:${g[1]}"`;

  const state = { cart: 1429, cartCount: 3, wish: 4, cmp: 2, slide: 0 };

  /* ---------- Toast + header ---------- */
  let toastTimer;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg; el.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }
  function renderHeader() {
    $('#total').textContent = money(state.cart);
    $('#cart-count').textContent = state.cartCount;
    $('#wish-count').textContent = state.wish;
    $('#cmp-count').textContent = state.cmp;
  }
  function addToCart(price, msg = 'Added to cart') {
    state.cart += price; state.cartCount += 1; renderHeader(); toast(msg);
  }

  /* ---------- Departments ---------- */
  function initDepartments() {
    $('#dep').innerHTML = D.DEPARTMENTS.map(([icon, label, badge, kind, cls], i) => `
      <a href="#" class="${cls || ''}${i === D.ACTIVE_DEPARTMENT ? ' on' : ''}"><i>${icon}</i>${label}
        <em class="${kind || ''}">${badge || '›'}</em></a>`).join('');
    $('#dep').addEventListener('click', (e) => {
      const a = e.target.closest('a');
      if (!a) return;
      e.preventDefault();
      $$('#dep a').forEach((x) => x.classList.toggle('on', x === a));
    });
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
    $('#hero').style.backgroundImage =`linear-gradient(90deg, #080d14 28%, transparent 85%), url("${s.image}")`;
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
    $('#deals').innerHTML += D.DEALS.map(([off, tag, name, rating, reviews, price, old, g, image], i) => `
      <article class="card d-card">
        <div class="tile" ${tile(g)}>
          <img src="${image}" alt="${name}" loading="lazy">
          <span class="d-off">-${off}%</span><span class="d-tag">${tag}</span>
        </div>
        <div class="d-meta"><span><span class="star">★</span> ${rating} (${reviews})</span><span class="in">● In Stock</span></div>
        <h3>${name}</h3>
        <div class="d-price">${money(price)}<s>${money(old)}</s></div>
        <button class="d-add" data-i="${i}">🛍︎ Add to Cart</button>
      </article>`).join('');

    $('#deals').addEventListener('click', (e) => {
      const b = e.target.closest('.d-add');
      if (b) addToCart(D.DEALS[b.dataset.i][5]);
    });

    const track = $('#deals');
    const step = () => track.querySelector('.d-card').offsetWidth + 16;
    $('#prev').onclick = () => track.scrollBy({ left: -step(), behavior: 'smooth' });
    $('#next').onclick = () => track.scrollBy({ left: step(), behavior: 'smooth' });
  }

  /* ---------- Recommended ---------- */
  function initRecs() {
    $('#recs').innerHTML = D.RECS.map(([chip, name, specs, price, old, g, image], i) => `
      <article class="card r-card">
        <div class="tile${image ? ' has-image' : ''}" ${tile(g)}>
          ${image ? `<img src="${image}" alt="${name}" loading="lazy">` : ''}
          <span class="r-chip">${chip}</span>
        </div>
        <div class="specs">${specs.map((s) => `<span>${s}</span>`).join('')}</div>
        <h3>${name}</h3>
        <div class="r-foot">
          <div class="d-price">${money(price)}<s>${money(old)}</s></div>
          <button data-i="${i}" aria-label="Add to cart">🛒︎</button>
        </div>
      </article>`).join('');
    $('#recs').addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (b) addToCart(D.RECS[b.dataset.i][3]);
    });
  }

  /* ---------- Small stuff ---------- */
  function initMisc() {
    $$('[data-demo]').forEach((el) => el.addEventListener('click', (e) => { e.preventDefault(); toast(el.dataset.demo); }));
    $('#claim').onclick = () => addToCart(1349.99, 'Unit claimed and added to cart');
    $('#subscribe').onsubmit = (e) => { e.preventDefault(); toast('Check your inbox for the $20 code'); e.target.reset(); };
  }

  initDepartments();
  initHero();
  initDeals();
  initRecs();
  initMisc();
  renderHeader();
})();
