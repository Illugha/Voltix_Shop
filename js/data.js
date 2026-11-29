/* Content and constants. Edit text and prices here, not in main.js. */
window.VOLTIX_DATA = {
  BASE_PRICE: 2399,      // price with the default options selected
  START_CART: 1429,      // initial cart total shown in the header
  MONTHS: 20,            // used for the "$/mo" estimate

  SPECS: [
    ['Processor (CPU)',         'Intel Core i9-14900HX (24C/32T up to 5.8GHz)'],
    ['Graphics Processor (GPU)', 'NVIDIA GeForce RTX 4090 16GB GDDR6X (175W)'],
    ['Display Panel',           '16.0" QHD+ (2560x1600) Mini-LED 240Hz 3ms, DCI-P3 100%'],
    ['Installed Memory',        '32GB (2 x 16GB) DDR5-5600MHz SO-DIMM'],
    ['Storage Architecture',    '2TB PCIe 4.0 NVMe M.2 Performance SSD'],
    ['Battery & Power',         '90WHrs, 4-cell Li-ion | 330W Fast GaN Adapter'],
    ['I/O Connectivity',        '1x TB4, 1x USB-C 3.2 Gen2, 2x USB-A, HDMI 2.1, 2.5G LAN'],
    ['Weight & Dimensions',     '2.65 kg (5.84 lbs) | 35.4 x 26.4 x 2.26 cm']
  ],

  TABS: [
    {
      label: 'Technical Specifications',
      title: 'Comprehensive Hardware Matrix',
      sub: 'Factory certified technical profile benchmarked with BIOS build 312.',
      action: '⇩ Download Spec PDF (1.4 MB)',
      rows: 'SPECS'   // uses the SPECS list above
    },
    {
      label: 'Features & Tech',
      title: 'Features & Tech',
      sub: 'Built to sustain flagship performance for long sessions.',
      rows: [
        ['Cooling',  'Tri-fan with liquid metal on CPU'],
        ['Display',  'Nebula HDR, 1100 nits peak'],
        ['Keyboard', 'Per-key RGB, Aura Sync'],
        ['Wireless', 'Wi-Fi 6E, Bluetooth 5.3']
      ]
    },
    {
      label: 'Verified Reviews (128)',
      title: 'Verified Reviews (128)',
      sub: 'Average rating 4.9 out of 5 from verified buyers.',
      rows: [
        ['★★★★★', 'Thermals stay quiet under load, and the screen is stunning.'],
        ['★★★★★', 'Best portable rig I have owned. Battery is fine for work.']
      ]
    },
    {
      label: 'Warranty & Support',
      title: 'Warranty & Support',
      sub: 'Coverage and support options for this laptop.',
      rows: [
        ['Base warranty',   '1 year, parts and labor'],
        ['Voltix Pro Care', '3-year plan available at checkout'],
        ['Returns',         '30 days, no restocking fee'],
        ['Support',         '24/7 hotline +1 800 892-VOLT']
      ]
    }
  ],

  // [brand, name, badge, rating, price]
  ALTERNATIVES: [
    ['LENOVO LEGION', 'Legion Pro 7i 16" QHD 240Hz, Core i9-14900HX, RTX 4080, 32GB RAM', 'RTX 4080', '4.8 (94)',  2199, 'images/thumb-lenovo.jpg'],
    ['RAZER', 'Razer Blade 16 Dual-Mode Mini-LED, i9-14900HX, RTX 4090, 32GB RAM', 'DUAL-UHD', '4.7 (82)',  3299.99, 'images/thumb-razer.jpg'],
    ['MSI GAMING', 'MSI Titan 18 HX 4K 120Hz Mini-LED, i9-14900HX, RTX 4090, 64GB DDR5', '18-INCH 4K', '4.9 (47)',  4599, 'images/thumb-msi.jpg'],
    ['ALIENWARE', 'Alienware m16 R2 QHD+ 240Hz, Ultra 7 155H, RTX 4070, 1TB NVMe', 'RTX 4070', '4.6 (112)', 1699.99, 'images/thumb-alienware.jpg']
  ]
};
