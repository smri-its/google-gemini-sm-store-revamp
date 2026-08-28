const fs = require('fs');
const path = require('path');

const targetDir = path.join(__dirname, '..', 'public', 'assets', 'images');

if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

function createSVG(title, subtitle, bgColor, textColor, accentColor) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${bgColor}"/>
      <stop offset="100%" stop-color="${accentColor}"/>
    </linearGradient>
  </defs>
  <rect width="600" height="600" rx="32" fill="url(#bgGrad)"/>
  <circle cx="520" cy="80" r="140" fill="#ffffff" opacity="0.08"/>
  <circle cx="80" cy="520" r="180" fill="#ffffff" opacity="0.05"/>
  <g transform="translate(300, 260)" text-anchor="middle">
    <rect x="-180" y="-120" width="360" height="240" rx="24" fill="#ffffff" opacity="0.15" stroke="#ffffff" stroke-width="2"/>
    <text y="-10" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="28" font-weight="900" fill="${textColor}">${title}</text>
    <text y="35" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="16" font-weight="700" fill="${textColor}" opacity="0.9">${subtitle}</text>
    <rect x="-70" y="65" width="140" height="32" rx="16" fill="#0033ff"/>
    <text y="86" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="900" fill="#ffffff">SHOPEE MALL</text>
  </g>
</svg>`;
}

const assets = [
  { name: 'shopee-parisian-slides.svg', title: 'PARISIAN', subtitle: 'Comfort Slide Sandals', bg: '#002199', text: '#ffffff', accent: '#00186b' },
  { name: 'shopee-crocs-clog.svg', title: 'CROCS', subtitle: 'Classic Unisex Clog Navy', bg: '#0033ff', text: '#ffffff', accent: '#002199' },
  { name: 'shopee-levis-501.svg', title: "LEVI'S 501", subtitle: 'Original Straight Denim', bg: '#1e293b', text: '#ffffff', accent: '#0f172a' },
  { name: 'shopee-milano-loafers.svg', title: 'MILANO', subtitle: 'Leather Slip-On Loafers', bg: '#475569', text: '#ffffff', accent: '#334155' },
  { name: 'shopee-toughkids-shoes.svg', title: 'TOUGH KIDS', subtitle: 'Black Leather School Shoes', bg: '#0f172a', text: '#ffffff', accent: '#00186b' },
  { name: 'shopee-keds-champion.svg', title: 'KEDS', subtitle: 'Champion Leather Sneakers', bg: '#0284c7', text: '#ffffff', accent: '#0369a1' },
  { name: 'shopee-parisian-heels.svg', title: 'PARISIAN', subtitle: 'Strappy Block Heel Sandals', bg: '#002199', text: '#ffffff', accent: '#00186b' },
  { name: 'shopee-baleno-tee.svg', title: 'BALENO', subtitle: 'Solid Crewneck Cotton Tee', bg: '#2563eb', text: '#ffffff', accent: '#1d4ed8' },
  { name: 'shopee-smyouth-hoodie.svg', title: 'SM YOUTH', subtitle: 'Oversized Streetwear Hoodie', bg: '#3b82f6', text: '#ffffff', accent: '#1d4ed8' },
  { name: 'shopee-gtw-crop.svg', title: 'GTW DOMINO', subtitle: 'Casual Ribbed Crop Top', bg: '#0284c7', text: '#ffffff', accent: '#0369a1' },
  { name: 'shopee-smhome-bins.svg', title: 'SM HOME', subtitle: 'Multipurpose Fabric Bins (Set of 3)', bg: '#0d9488', text: '#ffffff', accent: '#0f766e' },
  { name: 'shopee-smhome-pillow.svg', title: 'SM HOME', subtitle: 'Contour Memory Foam Pillow', bg: '#0284c7', text: '#ffffff', accent: '#0369a1' },
  { name: 'shopee-akemi-bedsheet.svg', title: 'AKEMI', subtitle: 'Cotton Touch 800TC Bedsheet Set', bg: '#475569', text: '#ffffff', accent: '#334155' },
  { name: 'shopee-surplus-fan.svg', title: 'SURPLUS', subtitle: 'Desk Mini Rechargeable Fan', bg: '#0284c7', text: '#ffffff', accent: '#0369a1' },
  { name: 'shopee-everbilena-lipstick.svg', title: 'EVER BILENA', subtitle: 'Matte Liquid Lipstick Duo', bg: '#002199', text: '#ffffff', accent: '#00186b' },
  { name: 'shopee-careline-powder.svg', title: 'CARELINE', subtitle: 'Oil Control Pressed Powder', bg: '#2563eb', text: '#ffffff', accent: '#1d4ed8' },
  { name: 'shopee-babycompany-onesies.svg', title: 'BABY COMPANY', subtitle: 'Organic Cotton Onesies Set of 3', bg: '#38bdf8', text: '#ffffff', accent: '#0284c7' },
  { name: 'shopee-toykingdom-blocks.svg', title: 'TOY KINGDOM', subtitle: 'Wooden Educational Building Blocks', bg: '#0033ff', text: '#ffffff', accent: '#002199' },
];

assets.forEach(asset => {
  const svgContent = createSVG(asset.title, asset.subtitle, asset.bg, asset.text, asset.accent);
  fs.writeFileSync(path.join(targetDir, asset.name), svgContent, 'utf8');
});

console.log(`Generated ${assets.length} Shopee Mall SVG image assets.`);
