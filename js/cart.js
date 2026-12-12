/* Cart page behaviour. Content lives in js/cart-data.js. */
(() => {
  'use strict';

  const C = window.VOLTIX_CART;
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const money = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const sign = (n) => (n < 0 ? '-' : '') + money(Math.abs(n));

  const state = {
    items: JSON.parse(JSON.stringify(C.ITEMS)),
    selected: new Set(C.ITEMS.map((i) => i.id)),
    promo: C.DEFAULT_PROMO,        // applied code, or ''
    compared: new Set(), wish: 4, cmpBase: 2
  };

  /* ---------- Toast ---------- */
  let timer;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg; el.classList.add('show');
    clearTimeout(timer); timer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  /* ---------- Maths: only ticked items are counted ---------- */
  function totals() {
    const sel = state.items.filter((i) => state.selected.has(i.id));
    const merch   = sel.reduce((s, i) => s + i.price * i.qty, 0);
    const plans   = sel.reduce((s, i) => s + (i.addon && i.addon.on ? i.addon.price : 0), 0);
    const voucher = sel.length && state.promo ? C.PROMOS[state.promo] : 0;
    const shipping = sel.length && merch < C.FREE_SHIPPING_FROM ? C.SHIPPING_FEE : 0;
    const subtotal = merch + plans;
    const tax = Math.max(0, subtotal - voucher) * C.TAX_RATE;
    return { sel, merch, plans, voucher, shipping, subtotal, tax,
             total: sel.length ? subtotal - voucher + shipping + tax : 0,
             units: sel.reduce((s, i) => s + i.qty, 0) };
  }

  /* ---------- Items ---------- */
  function itemHTML(i) {
    const line = i.price * i.qty;
    const sub = i.qty > 1 ? `<small>(${money(i.price)} each)</small>`
              : i.old ? `<em>Save ${money((i.old - i.price) * i.qty)}</em>` : `<small>${i.note || ''}</small>`;
    const status = i.seller ? '<span class="tg gr">● Voltix Verified Seller</span>' : i.status ? `<span class="tg gr">● ${i.status}</span>` : '';
    const tags = i.tags.map(([t, c]) => `<span class="tg ${c}">${t}</span>`).join('');
    return `
      <article class="card ci" data-id="${i.id}">
        <input type="checkbox" class="chk" data-sel aria-label="Select item"${state.selected.has(i.id) ? ' checked' : ''}>
        <div class="ci-img tile" style="--g1:${i.g[0]};--g2:${i.g[1]}">${i.off ? `<span class="ci-off">-${i.off}%</span>` : ''}${i.img ? `<img src="${i.img}" alt="">` : ''}</div>
        <div class="ci-main">
          <div class="ci-top">
            <div>
              <div class="ci-tags">${status}<span>SKU: ${i.sku}</span>${tags}</div>
              <h2>${i.title}</h2>
              <div class="ci-desc">${i.desc}</div>
            </div>
            <div class="ci-price"><b>${money(line)}</b>${i.old ? `<s>${money(i.old * i.qty)}</s>` : ''}${sub}</div>
          </div>
          ${i.addon ? `<label class="addon"><input type="checkbox" class="chk" data-addon${i.addon.on ? ' checked' : ''}>
            <span><b>${i.addon.title}</b> ${i.addon.desc}</span><span class="p">+${money(i.addon.price)}</span></label>` : ''}
          <div class="ci-act">
            <div class="qty2"><button data-act="minus" aria-label="Decrease">−</button><span>${i.qty}</span><button data-act="plus" aria-label="Increase">+</button></div>
            <div class="links"><button data-act="save">⚑ Save for later</button><button data-act="compare">⚖ Compare</button><button data-act="remove">🗑︎ Remove</button></div>
          </div>
        </div>
      </article>`;
  }

  function renderItems() {
    $('#items').innerHTML = state.items.length
      ? state.items.map(itemHTML).join('')
      : '<div class="card empty">Your cart is empty. <a href="index.html">Continue shopping hardware</a></div>';
    $('#item-count').textContent = state.items.length + (state.items.length === 1 ? ' item' : ' items');
    $('#sel-label').textContent = `Select All (${state.items.length})`;
    $('#sel-all').checked = state.items.length > 0 && state.items.every((i) => state.selected.has(i.id));
  }

  /* ---------- Summary + header ---------- */
  function renderSummary() {
    const t = totals();
    $('#os-count').textContent = `${t.units} Items In Cart`;
    $('#subtotal').textContent = money(t.subtotal);
    $('#plans').textContent = '+' + money(t.plans);
    $('#shipping').textContent = t.shipping ? money(t.shipping) : 'FREE';
    $('#shipping').className = t.shipping ? '' : 'gr';
    $('#voucher').hidden = !t.voucher;
    $('#voucher-code').textContent = state.promo ? `${state.promo} (Cyber Voucher)` : '';
    $('#voucher-amt').textContent = '-' + money(t.voucher);
    $('#tax').textContent = money(t.tax);
    $('#total-amt').textContent = money(t.total);

    const left = C.FREE_SHIPPING_FROM - t.merch;
    const pill = $('#ship-pill');
    pill.className = 'ship-pill' + (left > 0 ? ' low' : '');
    pill.textContent = left > 0 ? `Add ${money(left)} more for free express air shipping`
                                : `✓ Free Express Air Shipping Unlocked ($${C.FREE_SHIPPING_FROM}+ qualifying order)`;

    $('#total').textContent = money(t.total);
    $('#cart-count').textContent = state.items.length;
    $('#wish-count').textContent = state.wish;
    $('#cmp-count').textContent = state.cmpBase + state.compared.size;
  }

  const render = () => { renderItems(); renderSummary(); };

  function initItems() {
    $('#items').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-act]');
      if (!btn) return;
      const id = btn.closest('.ci').dataset.id;
      const item = state.items.find((i) => i.id === id);
      const act = btn.dataset.act;
      if (act === 'plus') item.qty = Math.min(9, item.qty + 1);
      else if (act === 'minus') item.qty = Math.max(1, item.qty - 1);
      else if (act === 'compare') { state.compared.add(id); toast('Added to compare'); }
      else { state.items = state.items.filter((i) => i.id !== id); toast(act === 'save' ? 'Saved for later' : 'Item removed'); }
      render();
    });

    $('#items').addEventListener('change', (e) => {
      const id = e.target.closest('.ci').dataset.id;
      if (e.target.matches('[data-sel]')) state.selected[e.target.checked ? 'add' : 'delete'](id);
      if (e.target.matches('[data-addon]')) state.items.find((i) => i.id === id).addon.on = e.target.checked;
      render();
    });

    $('#sel-all').onchange = (e) => {
      state.selected = new Set(e.target.checked ? state.items.map((i) => i.id) : []);
      render();
    };
    $('#rm-sel').onclick = () => {
      if (!state.selected.size) return toast('Nothing selected');
      state.items = state.items.filter((i) => !state.selected.has(i.id));
      state.selected.clear(); render(); toast('Selected items removed');
    };
  }

  /* ---------- Promo code ---------- */
  function initPromo() {
    const input = $('#promo'), btn = $('#promo-btn'), ok = $('#promo-ok');
    const paint = () => {
      input.value = state.promo || input.value;
      ok.hidden = !state.promo;
      btn.textContent = state.promo && input.value.toUpperCase() === state.promo ? 'Applied' : 'Apply';
    };
    input.oninput = () => { btn.textContent = input.value.toUpperCase() === state.promo ? 'Applied' : 'Apply'; };
    btn.onclick = () => {
      const code = input.value.trim().toUpperCase();
      if (!code) { state.promo = ''; toast('Promo code removed'); }
      else if (C.PROMOS[code]) { state.promo = code; toast(`${code} applied`); }
      else return toast('Invalid promo code');
      paint(); renderSummary();
    };
    paint();
  }

  /* ---------- Complements ---------- */
  function initComplements() {
    $('#cmp').innerHTML = C.COMPLEMENTS.map((p, i) => `
      <article class="cmp-card">
        <div class="tile" style="--g1:${p.g[0]};--g2:${p.g[1]}"></div>
        <div class="lbl">${p.label}</div>
        <h3 title="${p.title}">${p.title}</h3>
        <div class="cmp-foot"><span><b>${money(p.price)}</b><s>${money(p.old)}</s></span><button data-i="${i}">+ Add</button></div>
      </article>`).join('');

    $('#cmp').addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      const p = C.COMPLEMENTS[b.dataset.i];
      const have = state.items.find((i) => i.id === p.id);
      if (have) have.qty = Math.min(9, have.qty + 1);
      else state.items.push({ id: p.id, sku: p.sku, status: 'In Stock', tags: [], title: p.title, desc: p.label.toLowerCase(), price: p.price, old: p.old, off: Math.round((1 - p.price / p.old) * 100), qty: 1, g: p.g });
      state.selected.add(p.id);
      render(); toast('Added to cart');
    });
    const step = () => $('#cmp').querySelector('.cmp-card').offsetWidth + 16;
    $('#cmp-prev').onclick = () => $('#cmp').scrollBy({ left: -step(), behavior: 'smooth' });
    $('#cmp-next').onclick = () => $('#cmp').scrollBy({ left: step(), behavior: 'smooth' });
  }

  /* ---------- Misc ---------- */
  function initMisc() {
    $('#checkout').onclick = () => {
      const orderedItems = totals().sel;
      if (!orderedItems.length) return toast('Select at least one item to place your order');

      sessionStorage.setItem('voltix-order-confirmation', JSON.stringify(
        orderedItems.map(({ title, qty }) => ({ title, qty }))
      ));
      window.location.assign('../index.html');
    };
    $$('[data-demo]').forEach((el) => (el.onclick = () => toast(el.dataset.demo)));
    const subscribe = $('#subscribe');
    if (subscribe) {
      subscribe.onsubmit = (e) => { e.preventDefault(); toast('Check your inbox for the $20 code'); e.target.reset(); };
    }
  }

  initItems(); initPromo(); initComplements(); initMisc();
  render();
})();
