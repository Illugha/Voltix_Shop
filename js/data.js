/* Product details dictionary for pages/product_info.html. */
window.VOLTIX_DATA = {
  DEFAULT_PRODUCT_ID: 'asus-scar-16',
  MONTHS: 20,

  PRODUCTS: {
    'asus-scar-16': {
      category: 'Laptops & Computers',
      subcategory: 'Gaming Laptops',
      shortName: 'ASUS ROG Strix SCAR 16 (2024)',
      fullName: 'ASUS ROG Strix SCAR 16 (2024) Gaming Laptop – 16" QHD+ 240Hz Nebula HDR, Core i9-14900HX, RTX 4090, 32GB DDR5, 2TB SSD',
      releaseBadge: '2024 FLAGSHIP RELEASE',
      qas: 36,
      specSubtitle: 'Factory certified technical profile benchmarked with BIOS build 312.',
      gallery: [
        { full: 'images/hero.jpg', thumb: 'images/thumb-front.jpg', label: 'FRONT', alt: 'ASUS ROG Strix SCAR 16 front studio view' },
        { full: 'images/thumb-keys.jpg', thumb: 'images/thumb-keys.jpg', label: 'DECK / KEYS', alt: 'ASUS ROG Strix SCAR 16 RGB keyboard deck' },
        { full: 'images/thumb-lid.jpg', thumb: 'images/thumb-lid.jpg', label: 'SLASH LID', alt: 'ASUS ROG Strix SCAR 16 closed lid with slash lighting' },
        { full: 'images/thumb-ports.jpg', thumb: 'images/thumb-ports.jpg', label: 'I/O PORTS', alt: 'ASUS ROG Strix SCAR 16 rear I/O ports and cooling vents' }
      ],
      facts: [
        ['REFRESH', '240Hz 3ms'],
        ['PANEL PEAK', '1100 Nits HDR'],
        ['COOLING', 'Tri-Fan & Metal'],
        ['TOTAL TGP', '175W Boost']
      ],
      options: [
        {
          key: 'gpu',
          title: 'DEDICATED GRAPHICS (GPU)',
          hint: 'RTX 4090 16GB VRAM (175W)',
          dynamicHint: true,
          columns: 2,
          choices: [
            { name: 'RTX 4080', sub: '12GB GDDR6X (−$400)', delta: -400, label: 'RTX 4080 12GB VRAM (175W)' },
            { name: 'RTX 4090', sub: '16GB GDDR6X (Selected)', delta: 0, label: 'RTX 4090 16GB VRAM (175W)', selected: true }
          ]
        },
        {
          key: 'ram',
          title: 'SYSTEM MEMORY (DDR5 5600MHZ)',
          hint: 'Dual-Channel',
          columns: 3,
          choices: [
            { name: '16GB', sub: '−$150', delta: -150 },
            { name: '32GB', sub: 'Default', delta: 0, selected: true },
            { name: '64GB', sub: '+$180', delta: 180 }
          ]
        },
        {
          key: 'ssd',
          title: 'ULTRA-FAST STORAGE (PCIE 4.0 NVME)',
          hint: 'RAID 0 Ready',
          columns: 2,
          choices: [
            { name: '1TB M.2 SSD', sub: '−$120', delta: -120 },
            { name: '2TB NVMe PCIe 4.0', sub: 'Selected', delta: 0, selected: true }
          ]
        }
      ],
      specs: [
        ['Processor (CPU)', 'Intel Core i9-14900HX (24C/32T up to 5.8GHz)'],
        ['Graphics Processor (GPU)', 'NVIDIA GeForce RTX 4090 16GB GDDR6X (175W)'],
        ['Display Panel', '16.0" QHD+ (2560x1600) Mini-LED 240Hz 3ms, DCI-P3 100%'],
        ['Installed Memory', '32GB (2 x 16GB) DDR5-5600MHz SO-DIMM'],
        ['Storage Architecture', '2TB PCIe 4.0 NVMe M.2 Performance SSD'],
        ['Battery & Power', '90WHrs, 4-cell Li-ion | 330W Fast GaN Adapter'],
        ['I/O Connectivity', '1x TB4, 1x USB-C 3.2 Gen2, 2x USB-A, HDMI 2.1, 2.5G LAN'],
        ['Weight & Dimensions', '2.65 kg (5.84 lbs) | 35.4 x 26.4 x 2.26 cm']
      ],
      features: [
        ['Cooling', 'Tri-fan architecture with Conductonaut Extreme liquid metal'],
        ['Display', 'ROG Nebula HDR Mini-LED, 1100 nits peak, 2000+ dimming zones'],
        ['Keyboard', 'Per-key RGB chiclet with 2.0mm travel and Aura Sync'],
        ['Wireless', 'Wi-Fi 6E (802.11ax) + Bluetooth 5.3 + MUX Switch']
      ],
      reviewsList: [
        ['Alex M.', 'Very fast and quiet laptop. Games run smooth and the screen is very bright.'],
        ['Daniel R.', 'Great for gaming and work. The keyboard feels nice and cooling works well.']
      ],
      warranty: [
        ['Base Warranty', '1 year ASUS global parts and labor'],
        ['Voltix Pro Care', '3-year accidental + pixel guarantee at checkout'],
        ['Returns', '30 days, zero restocking fee'],
        ['Support', '24/7 hardware hotline +1 800 892-VOLT']
      ],
      bundle: {
        discount: 114,
        addons: [
          { name: 'ROG Ranger BP2701 Backpack', image: 'images/thumb-backpack.jpg', price: 119, oldPrice: 149, whiteBg: true },
          { name: 'ROG Harpe Ace AimLab Mouse', image: 'images/thumb-mouse.jpg', price: 129, oldPrice: 149 }
        ]
      }
    },

    'lenovo-legion-7i': {
      category: 'Laptops & Computers',
      subcategory: 'Gaming Laptops',
      shortName: 'Lenovo Legion Pro 7i Gen 9',
      fullName: 'Lenovo Legion Pro 7i Gen 9 16" WQXGA 240Hz Gaming Laptop – Intel Core i9-14900HX, RTX 4080, 32GB DDR5, 1TB SSD',
      releaseBadge: 'CREDIT 0% ELIGIBLE',
      qas: 24,
      specSubtitle: 'AI-tuned LA2-Q chip performance profile verified in Performance Mode.',
      gallery: [
        { full: 'images/thumb-lenovo.jpg', thumb: 'images/thumb-lenovo.jpg', label: 'FRONT VIEW', alt: 'Lenovo Legion Pro 7i Gen 9 studio view' }
      ],
      facts: [
        ['DISPLAY', '240Hz WQXGA'],
        ['BRIGHTNESS', '500 Nits IPS'],
        ['COOLING', 'ColdFront Vapor'],
        ['AI ENGINE', 'LA2-Q Chip']
      ],
      options: [
        {
          key: 'gpu',
          title: 'DEDICATED GRAPHICS (GPU)',
          hint: 'RTX 4080 12GB VRAM (175W)',
          dynamicHint: true,
          columns: 2,
          choices: [
            { name: 'RTX 4080', sub: '12GB GDDR6X (Selected)', delta: 0, label: 'RTX 4080 12GB VRAM (175W)', selected: true },
            { name: 'RTX 4090', sub: '16GB GDDR6X (+$450)', delta: 450, label: 'RTX 4090 16GB VRAM (175W)' }
          ]
        },
        {
          key: 'ram',
          title: 'SYSTEM MEMORY (DDR5 5600MHZ)',
          hint: 'Dual-Channel',
          columns: 2,
          choices: [
            { name: '32GB', sub: 'Default', delta: 0, selected: true },
            { name: '64GB', sub: '+$180', delta: 180 }
          ]
        },
        {
          key: 'ssd',
          title: 'NVME STORAGE',
          hint: '2x M.2 Slots',
          columns: 2,
          choices: [
            { name: '1TB PCIe 4.0', sub: 'Selected', delta: 0, selected: true },
            { name: '2TB PCIe 4.0', sub: '+$110', delta: 110 }
          ]
        }
      ],
      specs: [
        ['Processor (CPU)', 'Intel Core i9-14900HX (24 cores, up to 5.8GHz)'],
        ['Graphics Processor (GPU)', 'NVIDIA GeForce RTX 4080 12GB GDDR6 (175W TGP)'],
        ['Display Panel', '16.0" WQXGA (2560x1600) IPS 240Hz, 100% DCI-P3, G-SYNC'],
        ['Installed Memory', '32GB (2 x 16GB) DDR5-5600MHz'],
        ['Storage Architecture', '1TB M.2 2280 PCIe Gen 4 Performance SSD'],
        ['Battery & Power', '99.99Wh Super Rapid Charge | 330W Slim GaN'],
        ['I/O Connectivity', '1x TB4, 2x USB-C, 4x USB-A, HDMI 2.1, RJ45 Ethernet'],
        ['Weight & Dimensions', '2.62 kg (5.77 lbs) | Eclipse Black Anodized Aluminum']
      ],
      features: [
        ['Thermal System', 'Legion ColdFront vapor chamber with liquid metal compound'],
        ['AI Tuning', 'Lenovo AI Engine+ dynamically balances CPU & GPU wattage'],
        ['Keyboard', 'Legion TrueStrike per-key RGB with swappable keycaps'],
        ['Battery', '99.99Wh aircraft-legal maximum capacity with fast charge']
      ],
      reviewsList: [
        ['Mark T.', 'Clean look and strong speed. Runs big games without getting too hot.'],
        ['Nina S.', 'All cables plug into the back, so my desk stays neat and tidy.']
      ],
      warranty: [
        ['Base Warranty', '1 year Lenovo Legion Ultimate Support'],
        ['Voltix Pro Care', '3-year on-site service available at checkout'],
        ['Returns', '30 days, zero restocking fee'],
        ['Support', '24/7 hardware hotline +1 800 892-VOLT']
      ],
      bundle: {
        discount: 89,
        addons: [
          { name: 'Logitech MX Master 3S Wireless', image: 'images/image4-home-recs.jpg', price: 99.99, oldPrice: 109.99 },
          { name: 'ROG Ranger BP2701 Backpack', image: 'images/thumb-backpack.jpg', price: 119, oldPrice: 149, whiteBg: true }
        ]
      }
    },

    'razer-blade-16': {
      category: 'Laptops & Computers',
      subcategory: 'Gaming Laptops',
      shortName: 'Razer Blade 16 Dual-Mode',
      fullName: 'Razer Blade 16 Dual-Mode Mini-LED Gaming Laptop – 4K 120Hz / FHD+ 240Hz, Core i9-14900HX, RTX 4090, 32GB DDR5',
      releaseBadge: 'CNC ALUMINUM UNIBODY',
      qas: 19,
      specSubtitle: 'Calman Verified dual-mode Mini-LED display calibrated at factory.',
      gallery: [
        { full: 'images/thumb-razer.jpg', thumb: 'images/thumb-razer.jpg', label: 'STUDIO VIEW', alt: 'Razer Blade 16 Dual-Mode Mini-LED laptop' }
      ],
      facts: [
        ['DUAL PANEL', '4K 120 / FHD 240'],
        ['CHASSIS', 'CNC Aluminum'],
        ['GRAPHICS', 'RTX 4090 16GB'],
        ['COOLING', 'Vapor Chamber']
      ],
      options: [
        {
          key: 'gpu',
          title: 'DISPLAY & GRAPHICS EDITION',
          hint: 'RTX 4090 16GB + Dual-Mode Mini-LED',
          dynamicHint: true,
          columns: 2,
          choices: [
            { name: 'RTX 4080 + OLED', sub: 'QHD+ 240Hz (−$400)', delta: -400, label: 'RTX 4080 12GB + QHD+ 240Hz OLED' },
            { name: 'RTX 4090 + Mini-LED', sub: 'Dual-Mode (Selected)', delta: 0, label: 'RTX 4090 16GB + Dual-Mode Mini-LED', selected: true }
          ]
        },
        {
          key: 'ssd',
          title: 'NVME STORAGE',
          hint: 'PCIe 4.0',
          columns: 2,
          choices: [
            { name: '2TB SSD', sub: 'Selected', delta: 0, selected: true },
            { name: '4TB SSD', sub: '+$260', delta: 260 }
          ]
        }
      ],
      specs: [
        ['Processor (CPU)', 'Intel Core i9-14900HX (24-Core, up to 5.8GHz)'],
        ['Graphics Processor (GPU)', 'NVIDIA GeForce RTX 4090 16GB GDDR6 (up to 175W)'],
        ['Display Panel', '16" Dual-Mode Mini-LED: UHD+ 120Hz or FHD+ 240Hz'],
        ['Installed Memory', '32GB DDR5-5600MHz (Expandable up to 64GB)'],
        ['Storage Architecture', '2TB PCIe 4.0 NVMe M.2 SSD'],
        ['Audio & Speakers', 'THX Spatial Audio, 4-speaker array'],
        ['I/O Connectivity', 'TB4, USB-C 3.2 Gen 2, 3x USB-A, HDMI 2.1, UHS-II SD'],
        ['Weight & Dimensions', '2.45 kg (5.40 lbs) | CNC Milled T6 Aluminum']
      ],
      features: [
        ['Dual-Mode Panel', 'Switch seamlessly between native 4K 120Hz and esports 240Hz'],
        ['Unibody Build', 'Anodized matte black CNC aluminum chassis'],
        ['Chroma RGB', 'Per-key Razer Chroma anti-ghosting keyboard'],
        ['Creator Ready', '100% DCI-P3 + built-in full-size UHS-II SD card reader']
      ],
      reviewsList: [
        ['Chris B.', 'Very sharp screen and easy SD card slot. Great for video work and games.'],
        ['Sofia L.', 'Strong metal body that feels solid, with top speed inside.']
      ],
      warranty: [
        ['Base Warranty', '1 year Razer limited + 2-year battery coverage'],
        ['Voltix Pro Care', '3-year Voltix Pro Care available at checkout'],
        ['Returns', '30 days, zero restocking fee'],
        ['Support', '24/7 hardware hotline +1 800 892-VOLT']
      ],
      bundle: {
        discount: 95,
        addons: [
          { name: 'ROG Harpe Ace AimLab Mouse', image: 'images/thumb-mouse.jpg', price: 129, oldPrice: 149 },
          { name: 'Keychron Q1 Pro Mechanical', image: 'images/image5-home-deals.jpg', price: 199, oldPrice: 229 }
        ]
      }
    },

    'asus-zephyrus-g16': {
      category: 'Laptops & Computers',
      subcategory: 'Ultrabook Gaming',
      shortName: 'ASUS ROG Zephyrus G16 (2024)',
      fullName: 'ASUS ROG Zephyrus G16 (2024) Ultra-Slim Gaming Laptop – 16" 2.5K 240Hz OLED, AMD Ryzen 9, RTX 4070, 16GB/32GB, 1TB SSD',
      releaseBadge: 'ULTRA-SLIM 1.49CM OLED',
      qas: 29,
      specSubtitle: 'CNC aluminum ultra-thin OLED profile with 0.2ms pixel response.',
      gallery: [
        { full: 'images/thumb-front.jpg', thumb: 'images/thumb-front.jpg', label: 'FRONT VIEW', alt: 'ASUS ROG Zephyrus G16 2024 OLED laptop' }
      ],
      facts: [
        ['DISPLAY', '2.5K 240Hz OLED'],
        ['THICKNESS', '1.49 cm Slim'],
        ['WEIGHT', '1.85 kg Light'],
        ['RESPONSE', '0.2ms G-SYNC']
      ],
      options: [
        {
          key: 'ram',
          title: 'LPDDR5X MEMORY',
          hint: '7500MHz On-Board',
          columns: 2,
          choices: [
            { name: '16GB LPDDR5X', sub: '−$150', delta: -150 },
            { name: '32GB LPDDR5X', sub: 'Selected', delta: 0, selected: true }
          ]
        },
        {
          key: 'ssd',
          title: 'NVME STORAGE',
          hint: 'PCIe 4.0',
          columns: 2,
          choices: [
            { name: '1TB SSD', sub: 'Selected', delta: 0, selected: true },
            { name: '2TB SSD', sub: '+$120', delta: 120 }
          ]
        }
      ],
      specs: [
        ['Processor (CPU)', 'AMD Ryzen AI 9 / Ryzen 9 High-Efficiency Architecture'],
        ['Graphics Processor (GPU)', 'NVIDIA GeForce RTX 4070 8GB GDDR6 (105W Dynamic Boost)'],
        ['Display Panel', '16.0" 2.5K (2560x1600) ROG Nebula OLED 240Hz 0.2ms'],
        ['Installed Memory', '32GB LPDDR5X-7500MHz Dual-Channel'],
        ['Storage Architecture', '1TB PCIe 4.0 NVMe M.2 SSD'],
        ['Audio System', '6-Speaker Dolby Atmos with dual force-canceling woofers'],
        ['I/O Connectivity', 'USB4, USB-C, 2x USB-A, HDMI 2.1, SD Card Reader'],
        ['Weight & Dimensions', '1.85 kg (4.08 lbs) | 1.49 cm CNC Aluminum Chassis']
      ],
      features: [
        ['Nebula OLED', 'Pantone Validated OLED with 1,000,000:1 infinite contrast'],
        ['Slash Lighting', 'Customizable diagonal LED matrix across the aluminum lid'],
        ['Portability', 'All-day battery efficiency in a 1.85 kg travel frame'],
        ['Arc Flow Fans', 'Tri-fan 2nd-gen Arc Flow cooling with 0dB ambient mode']
      ],
      reviewsList: [
        ['Liam W.', 'Thin and light, but still very fast. The OLED colors look amazing.'],
        ['Anna P.', 'Clear sound from the speakers and easy to carry in a backpack.']
      ],
      warranty: [
        ['Base Warranty', '1 year ASUS global warranty + OLED burn-in protection'],
        ['Voltix Pro Care', '3-year accidental plan available at checkout'],
        ['Returns', '30 days, zero restocking fee'],
        ['Support', '24/7 hardware hotline +1 800 892-VOLT']
      ],
      bundle: {
        discount: 70,
        addons: [
          { name: 'ROG Ranger BP2701 Backpack', image: 'images/thumb-backpack.jpg', price: 119, oldPrice: 149, whiteBg: true },
          { name: 'Logitech MX Master 3S Wireless', image: 'images/image4-home-recs.jpg', price: 99.99, oldPrice: 109.99 }
        ]
      }
    },

    'msi-titan-18': {
      category: 'Laptops & Computers',
      subcategory: 'Desktop Replacements',
      shortName: 'MSI Titan 18 HX A14VIG',
      fullName: 'MSI Titan 18 HX A14VIG 18" 4K+ 120Hz Mini-LED Workstation – Core i9-14900HX, RTX 4090, 64GB DDR5, 4TB RAID SSD',
      releaseBadge: 'EXTREME DESKTOP CLASS',
      qas: 14,
      specSubtitle: '270W OverBoost Ultra combined CPU+GPU power envelope.',
      gallery: [
        { full: 'images/thumb-msi.jpg', thumb: 'images/thumb-msi.jpg', label: '18" TITAN', alt: 'MSI Titan 18 HX A14VIG workstation laptop' }
      ],
      facts: [
        ['PANEL', '18" 4K+ 120Hz'],
        ['OVERBOOST', '270W Combined'],
        ['KEYBOARD', 'Cherry MX Mech'],
        ['STORAGE', '3x M.2 (Gen 5)']
      ],
      options: [
        {
          key: 'ram',
          title: 'WORKSTATION MEMORY',
          hint: '4x SO-DIMM Slots (up to 192GB)',
          columns: 2,
          choices: [
            { name: '64GB DDR5', sub: 'Default', delta: 0, selected: true },
            { name: '128GB DDR5', sub: '+$380', delta: 380 }
          ]
        },
        {
          key: 'ssd',
          title: 'SUPER RAID STORAGE',
          hint: 'PCIe Gen 5 Ready',
          columns: 2,
          choices: [
            { name: '4TB NVMe SSD', sub: 'Selected', delta: 0, selected: true },
            { name: '6TB NVMe RAID', sub: '+$320', delta: 320 }
          ]
        }
      ],
      specs: [
        ['Processor (CPU)', 'Intel Core i9-14900HX (24-Core, OverBoost Ultra)'],
        ['Graphics Processor (GPU)', 'NVIDIA GeForce RTX 4090 16GB GDDR6 (175W)'],
        ['Display Panel', '18.0" UHD+ (3840x2400) Mini-LED 120Hz, 1000 nits'],
        ['Installed Memory', '64GB DDR5-5600MHz (4 Slots, Max 192GB)'],
        ['Storage Architecture', '4TB NVMe SSD (1x PCIe Gen5 + 2x PCIe Gen4 M.2)'],
        ['Keyboard', 'Cherry MX Ultra-Low Profile Mechanical Per-Key RGB'],
        ['Power & Cooling', '400W Power Brick | Massive 3D Vapor Chamber Cooler'],
        ['Weight & Dimensions', '3.60 kg (7.94 lbs) | Magnesium-Aluminum Alloy']
      ],
      features: [
        ['270W OverBoost', 'Sustains 175W GPU + 95W CPU simultaneously with zero throttling'],
        ['Cherry MX Switches', 'True tactile mechanical keyboard switches built into laptop'],
        ['Haptic Touchpad', 'Seamless illuminated RGB glass touchpad'],
        ['PCIe Gen 5 SSD', 'Supports up to 14,000+ MB/s sequential throughput']
      ],
      reviewsList: [
        ['Victor N.', 'As fast as a big desktop PC. The mechanical keyboard feels great to type on.'],
        ['Kate V.', 'Huge 18-inch bright screen makes both games and work super comfortable.']
      ],
      warranty: [
        ['Base Warranty', '2 years MSI global warranty'],
        ['Voltix Pro Care', '3-year priority replacement available at checkout'],
        ['Returns', '30 days, zero restocking fee'],
        ['Support', '24/7 hardware hotline +1 800 892-VOLT']
      ],
      bundle: {
        discount: 100,
        addons: [
          { name: 'Samsung 990 PRO 4TB PCIe 4.0', image: 'images/image3-home-recs.jpg', price: 319.99, oldPrice: 364.99 },
          { name: 'ROG Harpe Ace AimLab Mouse', image: 'images/thumb-mouse.jpg', price: 129, oldPrice: 149 }
        ]
      }
    },

    'alienware-m16': {
      category: 'Laptops & Computers',
      subcategory: 'Gaming Laptops',
      shortName: 'Dell Alienware m16 R2',
      fullName: 'Dell Alienware m16 R2 16" QHD+ 240Hz Gaming Laptop – Intel Core Ultra 9 185H, RTX 4070, 16GB DDR5, 1TB NVMe',
      releaseBadge: 'STEALTH MODE CHASSIS',
      qas: 22,
      specSubtitle: 'Redesigned compact thermal footprint with one-key Stealth Mode.',
      gallery: [
        { full: 'images/thumb-alienware.jpg', thumb: 'images/thumb-alienware.jpg', label: 'FRONT VIEW', alt: 'Dell Alienware m16 R2 gaming laptop' }
      ],
      facts: [
        ['DISPLAY', '240Hz QHD+'],
        ['PROCESSOR', 'Core Ultra 9'],
        ['STEALTH KEY', 'Instant Quiet'],
        ['FOOTPRINT', '15% Compact']
      ],
      options: [
        {
          key: 'ram',
          title: 'SYSTEM MEMORY (DDR5 5600MHZ)',
          hint: 'Upgradeable Dual-Channel',
          columns: 2,
          choices: [
            { name: '16GB DDR5', sub: 'Selected', delta: 0, selected: true },
            { name: '32GB DDR5', sub: '+$140', delta: 140 }
          ]
        },
        {
          key: 'ssd',
          title: 'NVME STORAGE',
          hint: 'Dual M.2 Slots',
          columns: 2,
          choices: [
            { name: '1TB SSD', sub: 'Selected', delta: 0, selected: true },
            { name: '2TB SSD', sub: '+$110', delta: 110 }
          ]
        }
      ],
      specs: [
        ['Processor (CPU)', 'Intel Core Ultra 9 185H (16 Cores, NPU AI Engine)'],
        ['Graphics Processor (GPU)', 'NVIDIA GeForce RTX 4070 8GB GDDR6 (140W)'],
        ['Display Panel', '16.0" QHD+ (2560x1600) 240Hz 3ms, ComfortView Plus'],
        ['Installed Memory', '16GB (2 x 8GB) DDR5-5600MHz'],
        ['Storage Architecture', '1TB PCIe NVMe M.2 SSD'],
        ['Battery & Power', '90Wh Lithium Ion | 240W Small Form Factor Adapter'],
        ['I/O Connectivity', 'TB4, USB-C 3.2, 2x USB-A, HDMI 2.1, microSD, RJ45'],
        ['Weight & Dimensions', '2.61 kg (5.75 lbs) | Dark Metallic Moon']
      ],
      features: [
        ['Stealth Mode', 'Fn+F2 instantly switches fans to silent & lighting to white'],
        ['Compact Form', 'Removed rear thermal shelf for easier backpack fit'],
        ['Cryo-Tech', 'Dual 94-blade fans with 4 copper heat pipes'],
        ['ComfortView', 'Hardware low-blue-light filter without color shift']
      ],
      reviewsList: [
        ['Max D.', 'One button makes the fans quiet for class or work, and fast again at home.'],
        ['Julia H.', 'Smaller and easier to carry than older models, with a fast 240Hz screen.']
      ],
      warranty: [
        ['Base Warranty', '1 year Dell Hardware Service'],
        ['Voltix Pro Care', '3-year Voltix Pro Care available at checkout'],
        ['Returns', '30 days, zero restocking fee'],
        ['Support', '24/7 hardware hotline +1 800 892-VOLT']
      ],
      bundle: {
        discount: 65,
        addons: [
          { name: 'ROG Ranger BP2701 Backpack', image: 'images/thumb-backpack.jpg', price: 119, oldPrice: 149, whiteBg: true },
          { name: 'ROG Harpe Ace AimLab Mouse', image: 'images/thumb-mouse.jpg', price: 129, oldPrice: 149 }
        ]
      }
    },

    'deal-apple-macbook-pro-16-m3-max-36gb-1tb-ssd': {
      category: 'Laptops & Computers',
      subcategory: 'Creator Workstations',
      shortName: 'MacBook Pro 16" M3 Max',
      fullName: 'Apple MacBook Pro 16” M3 Max (14-Core CPU / 30-Core GPU) – 36GB Unified Memory, 1TB SSD, Liquid Retina XDR',
      releaseBadge: 'TOP RATED CREATOR RIG',
      qas: 41,
      specSubtitle: 'Apple Silicon unified memory bandwidth up to 400GB/s.',
      gallery: [
        { full: 'images/image1-home-deals.jpg', thumb: 'images/image1-home-deals.jpg', label: 'STUDIO VIEW', alt: 'Apple MacBook Pro 16 M3 Max Space Black' }
      ],
      facts: [
        ['CHIP', 'M3 Max 14C/30C'],
        ['DISPLAY', 'Liquid Retina XDR'],
        ['BATTERY', 'Up to 22 Hours'],
        ['BANDWIDTH', '400GB/s Unified']
      ],
      options: [
        {
          key: 'memory',
          title: 'UNIFIED MEMORY',
          hint: '400GB/s High-Bandwidth',
          columns: 2,
          choices: [
            { name: '36GB Unified', sub: 'Selected', delta: 0, selected: true },
            { name: '48GB Unified', sub: '+$300', delta: 300 }
          ]
        },
        {
          key: 'ssd',
          title: 'APPLE SSD STORAGE',
          hint: 'Up to 7.4 GB/s',
          columns: 2,
          choices: [
            { name: '1TB SSD', sub: 'Selected', delta: 0, selected: true },
            { name: '2TB SSD', sub: '+$400', delta: 400 }
          ]
        }
      ],
      specs: [
        ['Processor (SoC)', 'Apple M3 Max (14-Core CPU, 16-Core Neural Engine)'],
        ['Graphics (GPU)', '30-Core Apple GPU with Hardware Ray Tracing'],
        ['Display Panel', '16.2" Liquid Retina XDR (3456x2234) ProMotion 120Hz'],
        ['Unified Memory', '36GB Unified Memory (400GB/s Bandwidth)'],
        ['Storage', '1TB NVMe High-Speed Apple SSD'],
        ['Battery Life', 'Up to 22 hours video playback | 140W USB-C MagSafe 3'],
        ['I/O Connectivity', '3x Thunderbolt 4, HDMI 2.1, SDXC, MagSafe 3, 3.5mm'],
        ['Weight & Finish', '2.16 kg (4.8 lbs) | Space Black Anodized Aluminum']
      ],
      features: [
        ['ProRes Engine', 'Dual ProRes encode/decode engines for 8K multi-cam timelines'],
        ['XDR Contrast', '1600 nits peak HDR and 1000 nits sustained brightness'],
        ['6-Speaker Sound', 'Force-canceling woofers with Spatial Audio & studio mics'],
        ['Silent Operation', 'Whisper-quiet thermals even under heavy Xcode & Blender loads']
      ],
      reviewsList: [
        ['David K.', 'Edits big videos smoothly on battery, and stays completely quiet.'],
        ['Olivia G.', 'Great battery life that lasts all day, and a very clean black finish.']
      ],
      warranty: [
        ['Base Warranty', '1 year Apple Limited Warranty + 90-day tech support'],
        ['AppleCare+ / Voltix', '3-year coverage available at checkout'],
        ['Returns', '30 days, zero restocking fee'],
        ['Support', '24/7 hardware hotline +1 800 892-VOLT']
      ],
      bundle: {
        discount: 85,
        addons: [
          { name: 'Logitech MX Master 3S Wireless', image: 'images/image4-home-recs.jpg', price: 99.99, oldPrice: 109.99 },
          { name: 'Bose QuietComfort Ultra Headphones', image: 'images/image4-home-deals.jpg', price: 349, oldPrice: 429 }
        ]
      }
    },

    'deal-asus-rog-strix-geforce-rtx-4080-super-16gb-oc': {
      category: 'PC Components',
      subcategory: 'Graphics Cards (GPU)',
      shortName: 'ASUS ROG Strix RTX 4080 Super OC',
      fullName: 'ASUS ROG Strix GeForce RTX 4080 Super 16GB GDDR6X OC Edition – 3.5-Slot Axial-Tech, Dual BIOS, Vapor Chamber',
      releaseBadge: 'HOT ALLOCATION',
      qas: 27,
      specSubtitle: 'Ada Lovelace architecture with DLSS 3.5 Frame Generation & Ray Reconstruction.',
      gallery: [
        { full: 'images/image2-home-deals.jpg', thumb: 'images/image2-home-deals.jpg', label: 'CARD VIEW', alt: 'ASUS ROG Strix GeForce RTX 4080 Super OC' }
      ],
      facts: [
        ['VRAM', '16GB GDDR6X'],
        ['CUDA CORES', '10,240 Cores'],
        ['BOOST CLOCK', '2670 MHz OC'],
        ['COOLING', 'Vapor Chamber']
      ],
      options: [
        {
          key: 'edition',
          title: 'FACTORY EDITION',
          hint: 'Patented Vapor Chamber',
          dynamicHint: true,
          columns: 2,
          choices: [
            { name: 'OC Black', sub: 'Selected', delta: 0, label: 'ROG Strix OC Black (2670 MHz)', selected: true },
            { name: 'OC White Edition', sub: '+$60', delta: 60, label: 'ROG Strix OC White (2670 MHz)' }
          ]
        }
      ],
      specs: [
        ['GPU Engine', 'NVIDIA GeForce RTX 4080 SUPER (10,240 CUDA Cores)'],
        ['Video Memory', '16GB GDDR6X (256-bit, 23 Gbps)'],
        ['Engine Clock', 'OC Mode: 2670 MHz | Default: 2640 MHz'],
        ['Interface', 'PCI Express 4.0 x16'],
        ['Display Outputs', '2x Native HDMI 2.1a, 3x Native DisplayPort 1.4a'],
        ['Power Connector', '1x 16-pin (12VHPWR) | Recommended 850W PSU'],
        ['Thermal Design', '3.5-Slot Diecast Shroud + Reverse-Spin Axial-Tech Fans'],
        ['Dimensions', '357.6 x 149.3 x 70.1 mm']
      ],
      features: [
        ['Vapor Chamber', 'Milled heatspreader drops GPU temps by up to 5°C under full load'],
        ['FanConnect II', 'Two PWM fan headers sync case airflow directly to GPU temperature'],
        ['Dual BIOS', 'Hardware switch toggles between Performance and Quiet fan curves'],
        ['DLSS 3.5', 'AI-accelerated 4K ray-traced gaming and OptiX rendering']
      ],
      reviewsList: [
        ['Roman F.', 'Runs cool and quiet even in 4K games. No strange noise at all.'],
        ['Samira C.', 'Very strong build and comes with a stand inside the box.']
      ],
      warranty: [
        ['Base Warranty', '3 years ASUS manufacturer warranty'],
        ['Voltix Pro Care', 'Instant replacement guarantee available at checkout'],
        ['Returns', '30 days, zero restocking fee'],
        ['Support', '24/7 hardware hotline +1 800 892-VOLT']
      ],
      bundle: {
        discount: 60,
        addons: [
          { name: 'Corsair Dominator Titanium 64GB', image: 'images/image2-home-recs.jpg', price: 299.99, oldPrice: 329.99 },
          { name: 'Samsung 990 PRO 4TB PCIe 4.0', image: 'images/image3-home-recs.jpg', price: 319.99, oldPrice: 364.99 }
        ]
      }
    },

    'deal-sony-playstation-5-slim-digital-extra-dualsense': {
      category: 'Gaming Consoles',
      subcategory: 'PlayStation 5',
      shortName: 'PS5 Slim Digital + Extra DualSense',
      fullName: 'Sony PlayStation 5 Slim Digital Edition Bundle + Extra DualSense Wireless Controller – 1TB Ultra-High Speed SSD, 4K 120Hz',
      releaseBadge: 'CO-OP BUNDLE DEAL',
      qas: 52,
      specSubtitle: 'Includes two official DualSense controllers with haptic feedback.',
      gallery: [
        { full: 'images/image3-home-deals.jpg', thumb: 'images/image3-home-deals.jpg', label: 'BUNDLE VIEW', alt: 'Sony PlayStation 5 Slim Digital Edition with DualSense' }
      ],
      facts: [
        ['STORAGE', '1TB NVMe SSD'],
        ['OUTPUT', 'Up to 4K 120Hz'],
        ['CONTROLLERS', '2x DualSense'],
        ['AUDIO', 'Tempest 3D']
      ],
      options: [
        {
          key: 'controllerColor',
          title: 'SECOND CONTROLLER COLOR',
          hint: 'Official Sony DualSense',
          dynamicHint: true,
          columns: 3,
          choices: [
            { name: 'White', sub: 'Classic', delta: 0, label: 'White DualSense', selected: true },
            { name: 'Midnight Black', sub: 'No extra cost', delta: 0, label: 'Midnight Black DualSense' },
            { name: 'Cobalt Blue', sub: '+$10', delta: 10, label: 'Cobalt Blue DualSense' }
          ]
        }
      ],
      specs: [
        ['CPU', 'AMD Ryzen Zen 2 (8 Cores / 16 Threads up to 3.5GHz)'],
        ['GPU', 'AMD Radeon RDNA 2-based (10.28 TFLOPS, Ray Tracing)'],
        ['System Memory', '16GB GDDR6 (448 GB/s)'],
        ['Internal Storage', '1TB Custom PCIe 4.0 NVMe SSD (5.5 GB/s raw)'],
        ['Video Output', 'HDMI 2.1: 4K 120Hz, VRR, HDR10, 8K support'],
        ['Audio', 'Tempest 3D AudioTech'],
        ['Included Controllers', '2x DualSense Wireless Controllers (Haptic + Adaptive Triggers)'],
        ['Dimensions & Weight', '358 x 80 x 216 mm | 2.6 kg Slim Design']
      ],
      features: [
        ['1TB Slim Upgrade', '30% smaller volume than launch model with expanded 1TB storage'],
        ['Two Controllers', 'Ready for local co-op right out of the box'],
        ['Haptic Feedback', 'Adaptive triggers and tactile vibrations match in-game physics'],
        ['Expandable', 'Tool-free M.2 NVMe expansion slot and optional disc drive support']
      ],
      reviewsList: [
        ['Timur A.', 'Great value bundle because it already comes with a second controller.'],
        ['Leo J.', 'Fits easily under the TV, looks neat, and runs very quietly.']
      ],
      warranty: [
        ['Base Warranty', '1 year Sony PlayStation warranty'],
        ['Voltix Pro Care', '3-year extended protection available at checkout'],
        ['Returns', '30 days, zero restocking fee'],
        ['Support', '24/7 hardware hotline +1 800 892-VOLT']
      ],
      bundle: {
        discount: 55,
        addons: [
          { name: 'Samsung 990 PRO 4TB PCIe 4.0', image: 'images/image3-home-recs.jpg', price: 319.99, oldPrice: 364.99 },
          { name: 'Bose QuietComfort Ultra Headphones', image: 'images/image4-home-deals.jpg', price: 349, oldPrice: 429 }
        ]
      }
    },

    'deal-bose-quietcomfort-ultra-wireless-headphones': {
      category: 'Audio & Headphones',
      subcategory: 'Noise Cancelling',
      shortName: 'Bose QuietComfort Ultra',
      fullName: 'Bose QuietComfort Ultra Wireless Noise Cancelling Headphones – Spatial Immersive Audio, CustomTune, 24-Hr Battery',
      releaseBadge: 'FLAGSHIP ANC AUDIO',
      qas: 31,
      specSubtitle: 'CustomTune sound calibration adapts to the unique shape of your ears.',
      gallery: [
        { full: 'images/image4-home-deals.jpg', thumb: 'images/image4-home-deals.jpg', label: 'SIDE PROFILE', alt: 'Bose QuietComfort Ultra Wireless Headphones' },
        { full: 'images/image4-home-big.jpg', thumb: 'images/image4-home-big.jpg', label: 'LIFESTYLE', alt: 'Bose QuietComfort Ultra studio presentation' }
      ],
      facts: [
        ['NOISE CANCEL', 'World-Class ANC'],
        ['SPATIAL', 'Immersive Audio'],
        ['BATTERY', 'Up to 24 Hours'],
        ['BLUETOOTH', '5.3 Multipoint']
      ],
      options: [
        {
          key: 'color',
          title: 'FINISH COLOR',
          hint: 'Black',
          dynamicHint: true,
          columns: 3,
          choices: [
            { name: 'Black', sub: 'Matte Finish', delta: 0, label: 'Triple Black', selected: true },
            { name: 'White Smoke', sub: 'Soft Neutral', delta: 0, label: 'White Smoke' },
            { name: 'Sandstone', sub: '+$15', delta: 15, label: 'Limited Sandstone' }
          ]
        }
      ],
      specs: [
        ['Noise Cancellation', 'Quiet Mode (Full ANC), Aware Mode, Immersion Mode'],
        ['Spatial Audio', 'Bose Immersive Audio (Still & Motion head-tracking)'],
        ['Battery Life', 'Up to 24 hours (18 hrs with Immersive Audio)'],
        ['Quick Charge', '15 min USB-C charge = 2.5 hours playback'],
        ['Connectivity', 'Bluetooth 5.3 Multipoint, Snapdragon Sound aptX Adaptive'],
        ['Wired Option', '2.5mm to 3.5mm audio cable included'],
        ['Microphones', 'Beamforming mic array for crystal-clear voice isolation'],
        ['Weight', '250g plush protein-leather ear cushions + hard case']
      ],
      features: [
        ['CustomTune Tech', 'Measures ear canal acoustics every time you power on'],
        ['Multipoint Sync', 'Stay connected to laptop and phone simultaneously'],
        ['All-Day Comfort', 'Zero clamping fatigue for long flights and focus blocks'],
        ['Touch Controls', 'Capacitive volume slider + physical multi-function button']
      ],
      reviewsList: [
        ['Emma R.', 'Blocks outside noise really well and feels soft on the ears for hours.'],
        ['Pavel Z.', 'Connects to my laptop and phone at the same time with no trouble.']
      ],
      warranty: [
        ['Base Warranty', '1 year Bose official warranty'],
        ['Voltix Pro Care', '2-year accidental coverage available at checkout'],
        ['Returns', '30 days, zero restocking fee'],
        ['Support', '24/7 hardware hotline +1 800 892-VOLT']
      ],
      bundle: {
        discount: 40,
        addons: [
          { name: 'Keychron Q1 Pro Mechanical', image: 'images/image5-home-deals.jpg', price: 199, oldPrice: 229 },
          { name: 'Logitech MX Master 3S Wireless', image: 'images/image4-home-recs.jpg', price: 99.99, oldPrice: 109.99 }
        ]
      }
    },

    'deal-keychron-q1-pro-wireless-custom-mechanical': {
      category: 'Peripherals',
      subcategory: 'Mechanical Keyboards',
      shortName: 'Keychron Q1 Pro Wireless',
      fullName: 'Keychron Q1 Pro QMK/VIA Wireless Custom Mechanical Keyboard – CNC Aluminum 75%, Double-Gasket, Hot-Swappable',
      releaseBadge: 'QMK / VIA CUSTOM',
      qas: 23,
      specSubtitle: 'Full 6063 CNC machined aluminum chassis with dual-mode wireless & wired.',
      gallery: [
        { full: 'images/image5-home-deals.jpg', thumb: 'images/image5-home-deals.jpg', label: '75% LAYOUT', alt: 'Keychron Q1 Pro Wireless Custom Mechanical Keyboard' }
      ],
      facts: [
        ['LAYOUT', '75% + Knob'],
        ['CHASSIS', 'CNC Aluminum'],
        ['FIRMWARE', 'QMK / VIA'],
        ['BATTERY', '4000mAh Li-Po']
      ],
      options: [
        {
          key: 'switch',
          title: 'PRE-INSTALLED SWITCHES',
          hint: 'Hot-Swappable 5-Pin PCB',
          dynamicHint: true,
          columns: 3,
          choices: [
            { name: 'K Pro Red', sub: 'Linear 45g', delta: 0, label: 'Keychron K Pro Red (Linear)', selected: true },
            { name: 'K Pro Brown', sub: 'Tactile 50g', delta: 0, label: 'Keychron K Pro Brown (Tactile)' },
            { name: 'K Pro Banana', sub: 'Early Tactile (+$10)', delta: 10, label: 'Keychron K Pro Banana' }
          ]
        }
      ],
      specs: [
        ['Layout', '75% Compact (84 Keys + Programmable Rotary Knob)'],
        ['Body Material', 'Full 6063 CNC Machined Aluminum (1.73 kg)'],
        ['Mount Style', 'Double-Gasket Mount with Silicone Pads + Poron Foam'],
        ['Connectivity', 'Bluetooth 5.1 (3 Devices) + USB-C Wired (1000Hz)'],
        ['Keycaps', 'OSA Profile Double-Shot PBT Keycaps (Mac + Win)'],
        ['PCB Features', 'Hot-Swappable 3-pin & 5-pin, South-Facing RGB'],
        ['Firmware', 'Open-Source QMK & Browser VIA Remapping'],
        ['Battery', '4000mAh Rechargeable (up to 300 hrs backlight off)']
      ],
      features: [
        ['Double-Gasket', 'Deep, cushioned acoustic profile with zero metallic ping'],
        ['Hot-Swappable', 'Swap switches in seconds without any soldering'],
        ['Mac & Windows', 'Physical OS toggle switch + extra keycaps in the box'],
        ['VIA Remapping', 'Reprogram any key, layer, or knob action directly in Chrome']
      ],
      reviewsList: [
        ['Noah S.', 'Heavy metal body and very pleasant typing sound right out of the box.'],
        ['Mia T.', 'Works wirelessly with 3 devices, so my desk stays clean with no wires.']
      ],
      warranty: [
        ['Base Warranty', '1 year Keychron official warranty'],
        ['Voltix Pro Care', '2-year peripheral protection available at checkout'],
        ['Returns', '30 days, zero restocking fee'],
        ['Support', '24/7 hardware hotline +1 800 892-VOLT']
      ],
      bundle: {
        discount: 35,
        addons: [
          { name: 'Logitech MX Master 3S Wireless', image: 'images/image4-home-recs.jpg', price: 99.99, oldPrice: 109.99 },
          { name: 'Bose QuietComfort Ultra Headphones', image: 'images/image4-home-deals.jpg', price: 349, oldPrice: 429 }
        ]
      }
    },

    'rec-alienware-aw3423dwf-qd-oled': {
      category: 'Monitors & Displays',
      subcategory: 'QD-OLED Gaming Monitors',
      shortName: 'Alienware AW3423DWF QD-OLED',
      fullName: 'Alienware AW3423DWF 34" Curved QD-OLED Gaming Monitor – 3440x1440, 165Hz/175Hz OC, 0.1ms GtG, DisplayHDR TrueBlack 400',
      releaseBadge: '90-DAY LOWEST PRICE',
      qas: 33,
      specSubtitle: 'Quantum Dot OLED self-lit pixels with 99.3% DCI-P3 coverage.',
      gallery: [
        { full: 'images/image1-home-recs.jpg', thumb: 'images/image1-home-recs.jpg', label: 'FRONT CURVE', alt: 'Alienware AW3423DWF QD-OLED ultrawide monitor' },
        { full: 'images/image2-home-big.jpg', thumb: 'images/image2-home-big.jpg', label: 'SETUP VIEW', alt: 'Alienware AW3423DWF ultrawide battlestation' }
      ],
      facts: [
        ['PANEL', '34" QD-OLED'],
        ['REFRESH', '175Hz / 0.1ms'],
        ['CURVATURE', '1800R Ultrawide'],
        ['BURN-IN CARE', '3-Yr Warranty']
      ],
      options: [
        {
          key: 'mount',
          title: 'MOUNTING KIT OPTION',
          hint: 'VESA 100x100 Compatible',
          dynamicHint: true,
          columns: 2,
          choices: [
            { name: 'Standard Ergonomic Stand', sub: 'Included', delta: 0, label: 'Height/Tilt/Swivel Stand', selected: true },
            { name: '+ Heavy Gas Desk Arm', sub: '+$89', delta: 89, label: 'Stand + Heavy-Duty VESA Arm' }
          ]
        }
      ],
      specs: [
        ['Screen Size & Curve', '34.18" Curved 1800R Ultrawide (21:9)'],
        ['Resolution', 'WQHD 3440 x 1440 Quantum Dot OLED'],
        ['Refresh & Response', 'Up to 175Hz OC (165Hz Native) | 0.1ms Gray-to-Gray'],
        ['HDR & Color', 'VESA DisplayHDR TrueBlack 400 (1000 nits peak), 99.3% DCI-P3'],
        ['Contrast Ratio', '1,000,000 : 1 Infinite OLED Contrast'],
        ['Adaptive Sync', 'AMD FreeSync Premium Pro + VESA AdaptiveSync'],
        ['Connectivity', '2x DisplayPort 1.4, 1x HDMI 2.0, 4x USB 3.2 Gen 1 Hub'],
        ['Warranty', '3-Year Advanced Exchange Including OLED Burn-In']
      ],
      features: [
        ['QD-OLED', 'Zero backlight haloing with razor-sharp text and vivid HDR highlights'],
        ['0.1ms Motion', 'Instant pixel transitions eliminate ghosting in fast shooters'],
        ['Creator Mode', 'Factory Delta E < 2 calibration with switchable sRGB / DCI-P3'],
        ['Console Mode', 'Accepts 4K HDR console signals and downscales cleanly']
      ],
      reviewsList: [
        ['Igor B.', 'Deep black colors and fast screen make every game look much better.'],
        ['Claire W.', 'Wide curved screen is great for games and movies, with a 3-year warranty.']
      ],
      warranty: [
        ['Base Warranty', '3 years Dell Advanced Exchange + OLED Burn-In Coverage'],
        ['Voltix Pro Care', 'Dead-pixel zero tolerance inspection prior to shipping'],
        ['Returns', '30 days, zero restocking fee'],
        ['Support', '24/7 hardware hotline +1 800 892-VOLT']
      ],
      bundle: {
        discount: 60,
        addons: [
          { name: 'Keychron Q1 Pro Mechanical', image: 'images/image5-home-deals.jpg', price: 199, oldPrice: 229 },
          { name: 'ROG Harpe Ace AimLab Mouse', image: 'images/thumb-mouse.jpg', price: 129, oldPrice: 149 }
        ]
      }
    },

    'rec-corsair-dominator-titanium-ddr5-64gb': {
      category: 'PC Components',
      subcategory: 'Desktop Memory (RAM)',
      shortName: 'Corsair Dominator Titanium 64GB',
      fullName: 'Corsair Dominator Titanium RGB DDR5 64GB (2 x 32GB) 6800MT/s CL30 Memory Kit – DHX Cooling, Swappable Top Bar',
      releaseBadge: 'BEST SELLER MEMORY',
      qas: 17,
      specSubtitle: 'Hand-sorted tightly screened memory ICs with Intel XMP 3.0 & iCUE.',
      gallery: [
        { full: 'images/image2-home-recs.jpg', thumb: 'images/image2-home-recs.jpg', label: '2x32GB KIT', alt: 'Corsair Dominator Titanium DDR5 64GB RGB RAM' }
      ],
      facts: [
        ['CAPACITY', '64GB (2x32GB)'],
        ['SPEED', '6800 MT/s'],
        ['LATENCY', 'CL30 Tight'],
        ['COOLING', 'Patented DHX']
      ],
      options: [
        {
          key: 'speed',
          title: 'MEMORY FREQUENCY PROFILE',
          hint: 'Intel XMP 3.0 Certified',
          dynamicHint: true,
          columns: 2,
          choices: [
            { name: '6000MT/s CL30', sub: 'AMD EXPO / XMP (−$30)', delta: -30, label: '6000MT/s CL30 EXPO/XMP' },
            { name: '6800MT/s CL30', sub: 'Selected High-Bin', delta: 0, label: '6800MT/s CL30 Intel XMP 3.0', selected: true }
          ]
        }
      ],
      specs: [
        ['Memory Capacity', '64GB (2 x 32GB Dual-Channel Kit)'],
        ['Tested Speed', '6800 MT/s (PC5-54400)'],
        ['Tested Latency', '30-40-40-96 at 1.40V'],
        ['Heatspreader', 'Forged Aluminum with Patented DHX PCB Cooling'],
        ['Lighting', '11 Individually Addressable CAPELLIX RGB LEDs per DIMM'],
        ['Top Bar', 'Removable & 3D-Printable / Swappable Fin Top Bar'],
        ['Profiles', 'Intel XMP 3.0 + Custom iCUE Profile Saving'],
        ['Module Height', '57.3 mm']
      ],
      features: [
        ['DHX Cooling', 'Cools both the memory ICs and the copper PCB ground plane'],
        ['Swappable Top', 'Swap the RGB light bar for sleek fin-style accessory kits'],
        ['Custom XMP', 'Store custom voltage and sub-timing profiles directly in iCUE'],
        ['64GB Sweet Spot', 'Ideal for 4K video timelines, local LLMs, and heavy multitasking']
      ],
      reviewsList: [
        ['Oleg P.', 'Fast and stable memory that started working at full speed right away.'],
        ['Denis K.', 'Stays cool under heavy work and looks very clean inside the PC case.']
      ],
      warranty: [
        ['Base Warranty', 'Limited Lifetime Corsair Manufacturer Warranty'],
        ['Voltix Pro Care', 'Express RMA replacement through Voltix'],
        ['Returns', '30 days, zero restocking fee'],
        ['Support', '24/7 hardware hotline +1 800 892-VOLT']
      ],
      bundle: {
        discount: 50,
        addons: [
          { name: 'Samsung 990 PRO 4TB PCIe 4.0', image: 'images/image3-home-recs.jpg', price: 319.99, oldPrice: 364.99 },
          { name: 'ASUS ROG Strix RTX 4080 Super', image: 'images/image2-home-deals.jpg', price: 1049, oldPrice: 1199 }
        ]
      }
    },

    'rec-samsung-990-pro-4tb-pcie-4-0': {
      category: 'Storage & Memory',
      subcategory: 'NVMe M.2 SSDs',
      shortName: 'Samsung 990 PRO 4TB Heatsink',
      fullName: 'Samsung 990 PRO 4TB PCIe 4.0 NVMe M.2 Internal SSD with Heatsink – Up to 7,450 MB/s, PS5 & PC Compatible',
      releaseBadge: 'HOT PICK STORAGE',
      qas: 44,
      specSubtitle: 'Nickel-coated controller + slim heatsink engineered for sustained PCIe 4.0 saturation.',
      gallery: [
        { full: 'images/image3-home-recs.jpg', thumb: 'images/image3-home-recs.jpg', label: 'HEATSINK', alt: 'Samsung 990 PRO 4TB NVMe SSD with Heatsink' },
        { full: 'images/image3-home-big.jpg', thumb: 'images/image3-home-big.jpg', label: 'DETAIL VIEW', alt: 'Samsung 990 PRO 4TB close-up' }
      ],
      facts: [
        ['CAPACITY', '4TB V-NAND'],
        ['SEQ READ', '7,450 MB/s'],
        ['SEQ WRITE', '6,900 MB/s'],
        ['ENDURANCE', '2,400 TBW']
      ],
      options: [
        {
          key: 'capacity',
          title: 'CAPACITY',
          hint: 'PCIe 4.0 x4 NVMe 2.0',
          columns: 2,
          choices: [
            { name: '2TB NVMe', sub: '−$150', delta: -150 },
            { name: '4TB NVMe', sub: 'Selected', delta: 0, selected: true }
          ]
        },
        {
          key: 'heatsink',
          title: 'THERMAL CONFIGURATION',
          hint: 'PS5 Slot Ready',
          dynamicHint: true,
          columns: 2,
          choices: [
            { name: 'Standard Bare Drive', sub: 'For Laptops (−$20)', delta: -20, label: 'Ultra-thin copper label (Laptop)' },
            { name: 'With Factory Heatsink', sub: 'Selected (PS5/PC)', delta: 0, label: 'Factory Slim Heatsink + RGB', selected: true }
          ]
        }
      ],
      specs: [
        ['Interface', 'PCIe Gen 4.0 x4, NVMe 2.0'],
        ['Form Factor', 'M.2 (2280) with Integrated Slim Heatsink'],
        ['Sequential Read', 'Up to 7,450 MB/s'],
        ['Sequential Write', 'Up to 6,900 MB/s'],
        ['Random Read / Write', 'Up to 1,400K / 1,550K IOPS'],
        ['DRAM Cache', '4GB LPDDR4 Low-Power SDRAM'],
        ['Endurance Rating', '2,400 TBW (Terabytes Written)'],
        ['Compatibility', 'Desktop PCs & Sony PlayStation 5 Expansion Slot']
      ],
      features: [
        ['50% More Efficient', 'In-house 8nm Pascal controller boosts MB/s per watt by 50%'],
        ['PS5 Ready', 'Slim 8.2mm heatsink fits directly inside the PlayStation 5 bay'],
        ['Dynamic Thermal Guard', 'Prevents thermal throttling during massive 500GB+ transfers'],
        ['Samsung Magician', 'Real-time drive health, firmware updates, and RGB control']
      ],
      reviewsList: [
        ['Anton G.', 'Easy to install in a PS5 or PC, and games load in just a few seconds.'],
        ['Hannah L.', '4TB is huge — plenty of space for lots of games and big files.']
      ],
      warranty: [
        ['Base Warranty', '5 years Samsung warranty or 2,400 TBW'],
        ['Voltix Pro Care', 'Free data-recovery consultation with Pro Care'],
        ['Returns', '30 days, zero restocking fee'],
        ['Support', '24/7 hardware hotline +1 800 892-VOLT']
      ],
      bundle: {
        discount: 45,
        addons: [
          { name: 'Corsair Dominator Titanium 64GB', image: 'images/image2-home-recs.jpg', price: 299.99, oldPrice: 329.99 },
          { name: 'Logitech MX Master 3S Wireless', image: 'images/image4-home-recs.jpg', price: 99.99, oldPrice: 109.99 }
        ]
      }
    },

    'rec-logitech-mx-master-3s-wireless': {
      category: 'Peripherals',
      subcategory: 'Productivity Mice',
      shortName: 'Logitech MX Master 3S',
      fullName: 'Logitech MX Master 3S Performance Wireless Mouse – 8,000 DPI Track-on-Glass Sensor, Quiet Clicks, MagSpeed Scroll Wheel',
      releaseBadge: 'CREATOR CHOICE',
      qas: 61,
      specSubtitle: 'Tracks cleanly even on 4mm clear glass with 90% quieter tactile clicks.',
      gallery: [
        { full: 'images/image4-home-recs.jpg', thumb: 'images/image4-home-recs.jpg', label: 'ERGONOMIC', alt: 'Logitech MX Master 3S Wireless Mouse' }
      ],
      facts: [
        ['SENSOR', '8,000 DPI Glass'],
        ['SCROLLING', 'MagSpeed 1000L/s'],
        ['ACOUSTICS', '90% Quiet Click'],
        ['BATTERY', '70 Days USB-C']
      ],
      options: [
        {
          key: 'color',
          title: 'FINISH',
          hint: 'Graphite',
          dynamicHint: true,
          columns: 2,
          choices: [
            { name: 'Graphite', sub: 'Included Logi Bolt', delta: 0, label: 'Graphite (Logi Bolt + BT)', selected: true },
            { name: 'Pale Gray', sub: 'Mac & PC Ready', delta: 0, label: 'Pale Gray (Logi Bolt + BT)' }
          ]
        }
      ],
      specs: [
        ['Sensor', 'Darkfield High-Precision (200 to 8,000 DPI, tracks on glass)'],
        ['Scroll Wheels', 'MagSpeed Electromagnetic Main Wheel + Side Thumb Wheel'],
        ['Buttons', '7 Buttons with 90% quieter tactile micro-switches'],
        ['Connectivity', 'Bluetooth Low Energy + Logi Bolt USB Receiver (3 Hosts)'],
        ['Battery Life', 'Up to 70 days on full charge | 1 min USB-C = 3 hrs'],
        ['Flow Support', 'Cross-computer clipboard & file transfer via Logi Options+'],
        ['OS Compatibility', 'Windows, macOS, Linux, ChromeOS, iPadOS'],
        ['Weight & Dimensions', '141 g | 124.9 x 84.3 x 51 mm']
      ],
      features: [
        ['MagSpeed Wheel', 'Auto-shifts from crisp ratchet precision to 1,000 lines/sec free-spin'],
        ['Quiet Clicks', 'Satisfying tactile bump with 90% less noise on calls or in studios'],
        ['8K DPI on Glass', 'Tracks accurately across polished wood, marble, and glass desks'],
        ['3-Device Easy-Switch', 'Jump between workstation, laptop, and tablet with one click']
      ],
      reviewsList: [
        ['Artem V.', 'Very comfortable in the hand, with quiet clicks and a fast scroll wheel.'],
        ['Laura M.', 'One battery charge easily lasts for two months of daily work.']
      ],
      warranty: [
        ['Base Warranty', '1 year Logitech limited hardware warranty'],
        ['Voltix Pro Care', '2-year instant swap plan available at checkout'],
        ['Returns', '30 days, zero restocking fee'],
        ['Support', '24/7 hardware hotline +1 800 892-VOLT']
      ],
      bundle: {
        discount: 30,
        addons: [
          { name: 'Keychron Q1 Pro Mechanical', image: 'images/image5-home-deals.jpg', price: 199, oldPrice: 229 },
          { name: 'Bose QuietComfort Ultra Headphones', image: 'images/image4-home-deals.jpg', price: 349, oldPrice: 429 }
        ]
      }
    }
  }
};
