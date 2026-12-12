/* Shared product registry and localStorage state across Voltix pages. */
(() => {
  'use strict';

  const KEYS = {
    favorites: 'voltix-favorites',
    comparison: 'voltix-comparison',
    cart: 'voltix-cart'
  };

  const CATALOG_PRODUCTS = [
    {
      id: 'asus-scar-16',
      brand: 'ASUS',
      brandLabel: 'ASUS ROG / TUF',
      name: 'ASUS ROG Strix SCAR 16 (2024) 16” QHD+ 240Hz Mini-LED, Intel Core i9-14900HX, RTX 4090',
      badge: 'TOP SALES',
      badgeTone: 'red',
      rating: 4.9,
      reviews: 187,
      price: 2399,
      oldPrice: 2899,
      image: 'images/hero.jpg',
      sku: 'ROG-16-990',
      stock: true,
      cpu: 'Intel',
      gpu: 'RTX 4090',
      tag: 'In Stock in Voltix Central Hub'
    },
    {
      id: 'lenovo-legion-7i',
      brand: 'Lenovo',
      brandLabel: 'Lenovo Legion',
      name: 'Lenovo Legion Pro 7i Gen 9 16” WQXGA 240Hz, Core i9-14900HX, RTX 4080',
      badge: 'CREDIT 0%',
      badgeTone: 'green',
      rating: 4.8,
      reviews: 112,
      price: 2949,
      oldPrice: 3299,
      image: 'images/thumb-lenovo.jpg',
      sku: 'LEGION-P7-4090',
      stock: true,
      cpu: 'Intel',
      gpu: 'RTX 4080',
      tag: 'In Stock (Only 4 units left)'
    },
    {
      id: 'razer-blade-16',
      brand: 'Razer',
      brandLabel: 'Razer',
      name: 'Razer Blade 16 Dual-Mode Mini-LED (4K 120Hz / FHD 240Hz), Core i9-14900HX',
      badge: 'HOT DEAL',
      badgeTone: 'red',
      rating: 4.7,
      reviews: 63,
      price: 3199,
      oldPrice: 3699,
      image: 'images/thumb-razer.jpg',
      sku: 'RZ-BLADE-16',
      stock: true,
      cpu: 'Intel',
      gpu: 'RTX 4090',
      tag: 'In Stock'
    },
    {
      id: 'asus-zephyrus-g16',
      brand: 'ASUS',
      brandLabel: 'ASUS ROG / TUF',
      name: 'ASUS ROG Zephyrus G16 (2024) 16” 2.5K 240Hz OLED, AMD Ryzen 9, RTX 4070',
      badge: 'OLED 2.5K',
      badgeTone: 'green',
      rating: 4.9,
      reviews: 95,
      price: 2199,
      oldPrice: 2499,
      image: 'images/thumb-front.jpg',
      sku: 'ROG-G16-OLED',
      stock: true,
      cpu: 'AMD',
      gpu: 'RTX 4070',
      tag: 'In Stock'
    },
    {
      id: 'msi-titan-18',
      brand: 'MSI',
      brandLabel: 'MSI',
      name: 'MSI Titan 18 HX A14VIG 18” 4K+ 120Hz Mini-LED, Intel Core i9-14900HX',
      badge: 'FLAGSHIP',
      badgeTone: 'red',
      rating: 4.9,
      reviews: 38,
      price: 4199,
      oldPrice: 4699,
      image: 'images/thumb-msi.jpg',
      sku: 'MSI-TITAN-18',
      stock: false,
      cpu: 'Intel',
      gpu: 'RTX 4090',
      tag: 'Pre-order'
    },
    {
      id: 'alienware-m16',
      brand: 'Alienware',
      brandLabel: 'Dell Alienware',
      name: 'Dell Alienware m16 R2 16” QHD+ 240Hz, Intel Core Ultra 9, RTX 4070',
      badge: 'STEALTH MODE',
      badgeTone: 'green',
      rating: 4.6,
      reviews: 74,
      price: 1999,
      oldPrice: 2299,
      image: 'images/thumb-alienware.jpg',
      sku: 'ALW-M16-R2',
      stock: true,
      cpu: 'Intel',
      gpu: 'RTX 4070',
      tag: 'In Stock'
    }
  ];

  const slug = (str) =>
    String(str)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

  const isInPagesDir = () =>
    window.location.pathname.replace(/\\/g, '/').includes('/pages/');

  const resolveImage = (src) => {
    if (!src) return '';
    if (/^(https?:|data:|\/|\.\.\/)/.test(src)) return src;
    return isInPagesDir() ? `../${src}` : src;
  };

  const getProductUrl = (id) =>
    `${isInPagesDir() ? '' : 'pages/'}product_info.html?id=${encodeURIComponent(id)}`;

  function getHomeProducts() {
    const home = window.VOLTIX_HOME;
    if (!home) return [];

    const deals = (home.DEALS || []).map(([off, tag, name, rating, reviews, price, old, g, image], i) => ({
      id: `deal-${slug(name)}`,
      brand: name.split(' ')[0],
      brandLabel: name.split(' ')[0],
      name,
      badge: `-${off}% · ${tag}`,
      badgeTone: 'red',
      rating,
      reviews,
      price,
      oldPrice: old,
      image,
      gradient: g,
      sku: `FLASH-${i + 1}`,
      stock: true,
      cpu: '—',
      gpu: tag,
      tag: 'In Stock',
      source: 'home'
    }));

    const recs = (home.RECS || []).map(([chip, name, specs, price, old, g, image], i) => ({
      id: `rec-${slug(name)}`,
      brand: name.split(' ')[0],
      brandLabel: name.split(' ')[0],
      name,
      badge: chip,
      badgeTone: 'green',
      rating: 4.8,
      reviews: 64,
      price,
      oldPrice: old,
      image,
      gradient: g,
      specs,
      sku: `REC-${i + 1}`,
      stock: true,
      cpu: specs[0] || '—',
      gpu: specs[1] || '—',
      tag: 'In Stock',
      source: 'home'
    }));

    return [...deals, ...recs];
  }

  function getAllProducts() {
    const map = new Map();
    for (const p of CATALOG_PRODUCTS) map.set(p.id, { ...p, source: 'catalog' });
    for (const p of getHomeProducts()) {
      if (!map.has(p.id)) map.set(p.id, p);
    }
    return [...map.values()];
  }

  function readArray(key) {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      return Array.isArray(value) ? value : [];
    } catch {
      return [];
    }
  }

  function writeArray(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }

  function getFavorites() {
    return [...new Set(readArray(KEYS.favorites).filter((id) => typeof id === 'string' && id.length > 0))];
  }

  function setFavorites(ids) {
    return writeArray(KEYS.favorites, [...new Set(ids)]);
  }

  function toggleFavorite(id) {
    const current = getFavorites();
    const exists = current.includes(id);
    const next = exists ? current.filter((x) => x !== id) : [...current, id];
    setFavorites(next);
    return { added: !exists, ids: next };
  }

  function clearFavorites() {
    return setFavorites([]);
  }

  function getComparison() {
    return [...new Set(readArray(KEYS.comparison).filter((id) => typeof id === 'string' && id.length > 0))];
  }

  function setComparison(ids) {
    return writeArray(KEYS.comparison, [...new Set(ids)]);
  }

  function toggleComparison(id) {
    const current = getComparison();
    const exists = current.includes(id);
    const next = exists ? current.filter((x) => x !== id) : [...current, id];
    setComparison(next);
    return { added: !exists, ids: next };
  }

  function clearComparison() {
    return setComparison([]);
  }

  function getCart() {
    return readArray(KEYS.cart).filter(
      (item) => item && typeof item.id === 'string' && Number.isInteger(item.quantity) && item.quantity > 0
    );
  }

  function setCart(items) {
    return writeArray(KEYS.cart, items);
  }

  function addToCart(id, qty = 1, price) {
    const cart = getCart();
    const hasCustomPrice = Number.isFinite(price);
    const existing = cart.find((item) =>
      item.id === id && (!hasCustomPrice ? item.price == null : item.price === price)
    );
    if (existing) existing.quantity += qty;
    else cart.push(hasCustomPrice ? { id, quantity: qty, price } : { id, quantity: qty });
    setCart(cart);
    return cart;
  }

  function getCartCount(cart = getCart()) {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }

  function getCartTotal(cart = getCart()) {
    const byId = new Map(getAllProducts().map((p) => [p.id, p]));
    return cart.reduce((sum, item) => {
      const product = byId.get(item.id);
      const unit = Number.isFinite(item.price) ? item.price : (product ? product.price : 0);
      return sum + unit * item.quantity;
    }, 0);
  }

  window.VOLTIX_STORE = {
    KEYS,
    CATALOG_PRODUCTS,
    slug,
    resolveImage,
    getProductUrl,
    getAllProducts,
    getFavorites,
    setFavorites,
    toggleFavorite,
    clearFavorites,
    getComparison,
    setComparison,
    toggleComparison,
    clearComparison,
    getCart,
    setCart,
    addToCart,
    getCartCount,
    getCartTotal
  };
})();

