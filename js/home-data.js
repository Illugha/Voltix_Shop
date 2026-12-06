/* Home page content. Edit slides, departments and products here. */
window.VOLTIX_HOME = {
  COUNTDOWN_SECONDS: 88 * 3600 + 42 * 60 + 13,   // "ENDS IN" timer start

  // Hero slides. Only the first one is from the design; the rest reuse products from this page.
  SLIDES: [
    { chip: '⚡ CYBER GENESIS RELEASE', eyebrow: 'FLAGSHIP HARDWARE RELEASE', l1: 'NEXT-GEN RTX 4090', l2: '& CORE I9 RIGS',
      desc: 'Unthrottled 4K workstation beasts calibrated for AI generative workloads and 240FPS gaming. Thermal-optimized with cryogenic cooling.',
      price: 2899, old: 3890, save: 'SAVE 35%', cta: 'Shop Cyber Drop', glow: '#0f5f78', image: 'images/image1-home-big.jpg' },
    { chip: '⚡ DISPLAY WEEK', eyebrow: 'QD-OLED ULTRAWIDE', l1: 'ALIENWARE AW3423DWF', l2: '175HZ · 0.1MS',
      desc: 'Curved QD-OLED with 0.1ms response for competitive play and colour-critical work.',
      price: 799.99, old: 899.99, save: 'SAVE 11%', cta: 'Shop Displays', glow: '#2a6a5a', image: 'images/image2-home-big.jpg' },
    { chip: '⚡ STORAGE DROP', eyebrow: 'PCIE 4.0 NVME', l1: 'SAMSUNG 990 PRO', l2: '4TB · 7450 MB/S',
      desc: 'Heatsink-equipped 4TB NVMe for game libraries, scratch disks and AI datasets.',
      price: 319.99, old: 364.99, save: 'SAVE 12%', cta: 'Shop Storage', glow: '#5a3a8a', image: 'images/image3-home-big.jpg' },
    { chip: '⚡ AUDIO EVENT', eyebrow: 'FLAGSHIP ANC', l1: 'BOSE QUIETCOMFORT', l2: 'ULTRA WIRELESS',
      desc: 'Immersive spatial audio and world-class noise cancelling with free shipping.',
      price: 349, old: 429, save: 'SAVE 19%', cta: 'Shop Audio', glow: '#7a4a2a', image: 'images/image4-home-big.jpg' }
  ],

  // [icon, label, badge text, badge style, extra class]  (m = grey, r = red, g = green dot)
  DEPARTMENTS: [
    ['▭', 'Laptops & Desktops'], ['▯', 'Smartphones & Gadgets'], ['▣', 'PC Hardware & GPUs', '●', 'g'],
    ['✜', 'Gaming & Consoles'], ['▤', 'TV & Smart Home'], ['♪', 'Audio & Hi-Fi'], ['⌚', 'Wearables & Health'],
    ['☷', 'Networking & Servers'], ['⌘', 'Apple Authorized Hub', 'M3', 'm'], ['✦', 'Promotions & Clearance', '-50%', 'r', 'promo']
  ],
  ACTIVE_DEPARTMENT: 2,

  // [off %, tag, name, rating, reviews, price, old, [g1, g2], image]
  DEALS: [
    [9,  'TOP RATED', 'Apple MacBook Pro 16” M3 Max (36GB / 1TB SSD)', 4.9, 128, 3199, 3499, ['#1b2a3e', '#0d1520'], 'images/image1-home-deals.jpg'],
    [13, 'HOT',       'ASUS ROG Strix GeForce RTX 4080 Super 16GB OC',  4.8, 94,  1049, 1199, ['#3a1d24', '#14111c'], 'images/image2-home-deals.jpg'],
    [10, 'BUNDLE',    'Sony PlayStation 5 Slim Digital + Extra DualSense', 4.9, 310, 449, 499, ['#233044', '#10161f'], 'images/image3-home-deals.jpg'],
    [19, 'FREE SHIP', 'Bose QuietComfort Ultra Wireless Headphones',    4.7, 82,  349,  429,  ['#2c2620', '#11151c'], 'images/image4-home-deals.jpg'],
    [13, 'QMK/VIA',   'Keychron Q1 Pro Wireless Custom Mechanical',     4.7, 87,  199,  229,  ['#1f2c3a', '#0e141c'], 'images/image5-home-deals.jpg']
  ],

  // [chip, name, specs, price, old, [g1, g2], image]
  RECS: [
    ['90-Day Low', 'Alienware AW3423DWF QD-OLED', ['175Hz', 'QD-OLED', '0.1ms'], 799.99, 899.99, ['#0f4a5a', '#0a1620'], 'images/image1-home-recs.jpg'],
    ['Best Seller', 'Corsair Dominator Titanium DDR5 64GB', ['64GB (2x32)', '6800MT/s', 'CL30'], 299.99, 329.99, ['#3a2f4a', '#11141c'], 'images/image2-home-recs.jpg'],
    ['Hot Pick', 'Samsung 990 PRO 4TB PCIe 4.0', ['4TB', '7450 MB/s', 'Heatsink'], 319.99, 364.99, ['#1a3550', '#0d131c'], 'images/image3-home-recs.jpg'],
    ['Creator Choice', 'Logitech MX Master 3S Wireless', ['8K DPI', 'Quiet Clicks', '70 Days'], 99.99, 109.99, ['#2a3340', '#10151d'], 'images/image4-home-recs.jpg']
  ]
};
