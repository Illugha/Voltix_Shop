/* Cart content. Edit starting items, recommendations and promo codes here. */
window.VOLTIX_CART = {
  FREE_SHIPPING_FROM: 150,
  SHIPPING_FEE: 14.99,
  TAX_RATE: 0.0625,
  PROMOS: { TECHBOOST: 50 },       // code -> dollars off
  DEFAULT_PROMO: 'TECHBOOST',

  // price / old are per unit. addon is an optional extra tied to the item.
  ITEMS: [
    { id: 'rog', sku: '#VX-88912', seller: true, tags: [['Tier 1 Flagship', 'cy']],
      title: 'ASUS ROG Strix SCAR 16 Gaming Laptop',
      desc: '16” QHD+ 240Hz Nebula HDR • Intel Core i9-14900HX • 32GB DDR5 • 2TB PCIe 4.0 NVMe • NVIDIA GeForce RTX 4080 (175W)',
      price: 2399, old: 2899, off: 17, qty: 1, img: '../images/hero.jpg', g: ['#1b2a3e', '#0d1520'],
      addon: { title: '+2 Years Voltix Care Accidental Protection Plan', desc: 'Drops, spills & lightning surge replacement.', price: 189, on: true } },
    { id: 'mouse', sku: '#VX-51004', status: 'In Stock • Ready to Ship', tags: [],
      title: 'Logitech G Pro X Superlight 2 Wireless Gaming Mouse (Matte Black)',
      desc: 'HERO 2 Sensor 32K DPI • LIGHTSPEED 4000Hz Polling Rate • Hybrid Optical-Mechanical Switches • 60g Ultralight',
      price: 159, note: 'MSRP Standard', qty: 1, img: '../images/thumb-mouse.jpg', g: ['#262b33', '#10141b'] },
    { id: 'ssd', sku: '#VX-33019', status: 'In Stock (14 units left)', tags: [['PS5 & PC Compatible', 'gy']],
      title: 'Samsung 990 PRO 2TB PCIe 4.0 NVMe SSD with Heatsink',
      desc: 'Up to 7,450 MB/s Read • 6,900 MB/s Write • Integrated Aluminum Thermal Shield • V-NAND TLC',
      price: 179, old: 219, off: 18, qty: 2, img: '../images/image3-home-recs.jpg', g: ['#1a3550', '#0d131c'] }
  ],

  // Frequently bought together. Added to the cart with the "+ Add" button.
  COMPLEMENTS: [
    { id: 'iets', label: 'THERMAL CARE', title: 'IETS GT500 Powerful Turbo Cooler', sku: '#VX-70211', price: 39.99, old: 59.99, g: ['#2a2f4a', '#10141c'] },
    { id: 'hdmi', label: 'HIGH BANDWIDTH', title: 'Voltix HyperLink HDMI 2.1 8K Cable', sku: '#VX-70355', price: 19.99, old: 29.99, g: ['#1c3a4a', '#0e151d'] },
    { id: 'desk', label: 'SPEED TEXTURE', title: 'Voltix Circuit Pro XL Gaming Desk Mat', sku: '#VX-70418', price: 24.99, old: 34.99, g: ['#2a3a3a', '#10161b'] }
  ]
};
