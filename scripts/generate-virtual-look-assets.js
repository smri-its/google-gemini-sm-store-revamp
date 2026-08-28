const fs = require('fs');
const path = require('path');

const outputDir = path.join(__dirname, '../public/assets/images/virtual-look');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// 1. Model Base Mannequin Frame SVG (height 600, width 400)
const modelBaseSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 650" width="100%" height="100%">
  <defs>
    <linearGradient id="bgGlow" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f0f9ff"/>
      <stop offset="100%" stop-color="#e0f2fe"/>
    </linearGradient>
    <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="#0033ff" flood-opacity="0.12"/>
    </filter>
  </defs>
  <rect width="400" height="650" rx="32" fill="url(#bgGlow)"/>
  <circle cx="200" cy="180" r="140" fill="#0033ff" opacity="0.04"/>
  <circle cx="200" cy="450" r="160" fill="#0033ff" opacity="0.03"/>
  
  <!-- Silhouette / Mannequin frame base -->
  <g filter="url(#shadow)">
    <!-- Head -->
    <ellipse cx="200" cy="95" rx="34" ry="44" fill="#cbd5e1" opacity="0.85"/>
    <path d="M 180 135 C 190 148 210 148 220 135 L 218 152 L 182 152 Z" fill="#cbd5e1" opacity="0.85"/>
    <!-- Neck -->
    <rect x="190" y="132" width="20" height="24" rx="4" fill="#cbd5e1" opacity="0.8"/>
    <!-- Shoulders & Torso guide -->
    <path d="M 140 165 C 170 152 230 152 260 165 C 275 175 275 220 270 270 L 255 350 L 145 350 L 130 270 C 125 220 125 175 140 165 Z" fill="#e2e8f0" opacity="0.6"/>
    <!-- Arms -->
    <path d="M 138 168 C 120 210 115 280 118 340 C 120 355 128 355 132 340 L 142 250" stroke="#cbd5e1" stroke-width="16" stroke-linecap="round" fill="none"/>
    <path d="M 262 168 C 280 210 285 280 282 340 C 280 355 272 355 268 340 L 258 250" stroke="#cbd5e1" stroke-width="16" stroke-linecap="round" fill="none"/>
    <!-- Legs -->
    <path d="M 152 350 L 160 580 C 162 600 176 600 178 580 L 194 360" fill="#cbd5e1" opacity="0.75"/>
    <path d="M 248 350 L 240 580 C 238 600 224 600 222 580 L 206 360" fill="#cbd5e1" opacity="0.75"/>
    <!-- Feet -->
    <ellipse cx="168" cy="595" rx="18" ry="8" fill="#94a3b8"/>
    <ellipse cx="232" cy="595" rx="18" ry="8" fill="#94a3b8"/>
  </g>
</svg>`;

// 2. Baleno Royal Blue Crewneck Tee Overlay SVG
const topBalenoTeeSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 650" width="100%" height="100%">
  <defs>
    <filter id="topShadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#000000" flood-opacity="0.15"/>
    </filter>
  </defs>
  <g filter="url(#topShadow)">
    <!-- Main Tee Body -->
    <path d="M 148 160 Q 200 175 252 160 L 278 185 L 265 240 L 250 230 L 248 340 Q 200 345 152 340 L 150 230 L 135 240 L 122 185 Z" fill="#0033ff"/>
    <!-- Collar -->
    <path d="M 175 162 C 185 178 215 178 225 162 C 215 170 185 170 175 162 Z" fill="#00186b"/>
    <!-- Sleeves stitching -->
    <path d="M 140 220 L 152 205" stroke="#2563eb" stroke-width="2"/>
    <path d="M 260 220 L 248 205" stroke="#2563eb" stroke-width="2"/>
    <!-- Baleno Logo Badge -->
    <rect x="180" y="215" width="40" height="14" rx="4" fill="#ffffff" opacity="0.9"/>
    <text x="200" y="225" font-family="Arial, sans-serif" font-size="8" font-weight="bold" fill="#0033ff" text-anchor="middle">BALENO</text>
  </g>
</svg>`;

// 3. SM Youth Electric Blue Hoodie Overlay SVG
const topSmYouthHoodieSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 650" width="100%" height="100%">
  <defs>
    <filter id="hoodieShadow">
      <feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="#000000" flood-opacity="0.2"/>
    </filter>
  </defs>
  <g filter="url(#hoodieShadow)">
    <!-- Hoodie Base -->
    <path d="M 142 155 C 170 148 230 148 258 155 L 285 190 L 268 260 L 252 248 L 250 355 Q 200 360 150 355 L 148 248 L 132 260 L 115 190 Z" fill="#1e3a8a"/>
    <!-- Hood shape -->
    <path d="M 165 145 C 160 110 240 110 235 145 C 220 155 180 155 165 145 Z" fill="#1e40af"/>
    <!-- Drawstrings -->
    <path d="M 188 152 L 186 200" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
    <path d="M 212 152 L 214 200" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
    <!-- Kangaroo Pocket -->
    <path d="M 165 290 L 235 290 L 245 340 L 155 340 Z" fill="#1d4ed8"/>
    <!-- SM Youth Graphic -->
    <text x="200" y="240" font-family="Arial, sans-serif" font-size="14" font-weight="900" fill="#fef08a" text-anchor="middle" letter-spacing="2">SM YOUTH</text>
  </g>
</svg>`;

// 4. GTW Sky Blue Crop Top Overlay SVG
const topGtwCropSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 650" width="100%" height="100%">
  <defs>
    <filter id="cropShadow">
      <feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#000000" flood-opacity="0.12"/>
    </filter>
  </defs>
  <g filter="url(#cropShadow)">
    <!-- Crop Top Body -->
    <path d="M 152 165 Q 200 178 248 165 L 268 185 L 255 225 L 246 218 L 244 275 Q 200 280 156 275 L 154 218 L 145 225 L 132 185 Z" fill="#0284c7"/>
    <!-- Ribbed texture lines -->
    <path d="M 170 175 L 170 270 M 185 175 L 185 272 M 200 175 L 200 275 M 215 175 L 215 272 M 230 175 L 230 270" stroke="#0369a1" stroke-width="2.5" opacity="0.6"/>
    <!-- GTW Label -->
    <text x="200" y="220" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#ffffff" text-anchor="middle">GTW</text>
  </g>
</svg>`;

// 5. Levi's 501 Straight Denim Jeans Overlay SVG
const bottomLevisJeansSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 650" width="100%" height="100%">
  <defs>
    <filter id="jeansShadow">
      <feDropShadow dx="0" dy="5" stdDeviation="6" flood-color="#000000" flood-opacity="0.18"/>
    </filter>
  </defs>
  <g filter="url(#jeansShadow)">
    <!-- Jeans Waistband to Hem -->
    <path d="M 148 335 L 252 335 L 258 575 Q 235 578 215 575 L 202 430 L 188 430 L 175 575 Q 155 578 132 575 Z" fill="#1e293b"/>
    <!-- Denim texture details & stitching -->
    <path d="M 148 335 L 252 335" stroke="#f59e0b" stroke-width="3"/>
    <path d="M 200 335 L 200 425" stroke="#f59e0b" stroke-width="2"/>
    <!-- Pockets -->
    <path d="M 152 338 C 160 365 178 365 182 338" stroke="#f59e0b" stroke-width="2" fill="none"/>
    <path d="M 248 338 C 240 365 222 365 218 338" stroke="#f59e0b" stroke-width="2" fill="none"/>
    <!-- Levi's Red Tab Badge -->
    <rect x="250" y="348" width="6" height="12" fill="#ef4444" rx="1"/>
  </g>
</svg>`;

// 6. Baleno Casual Chino Shorts Overlay SVG
const bottomBalenoShortsSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 650" width="100%" height="100%">
  <defs>
    <filter id="shortsShadow">
      <feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#000000" flood-opacity="0.15"/>
    </filter>
  </defs>
  <g filter="url(#shortsShadow)">
    <!-- Chino Shorts Body -->
    <path d="M 148 335 L 252 335 L 260 445 L 210 445 L 200 380 L 190 445 L 140 445 Z" fill="#334155"/>
    <!-- Belt Loops -->
    <rect x="165" y="333" width="6" height="12" fill="#475569"/>
    <rect x="197" y="333" width="6" height="12" fill="#475569"/>
    <rect x="229" y="333" width="6" height="12" fill="#475569"/>
    <!-- Hem Stitching -->
    <line x1="140" y1="440" x2="190" y2="440" stroke="#64748b" stroke-width="2"/>
    <line x1="210" y1="440" x2="260" y2="440" stroke="#64748b" stroke-width="2"/>
  </g>
</svg>`;

// 7. GTW High-Waist Denim Shorts Overlay SVG
const bottomGtwShortsSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 650" width="100%" height="100%">
  <defs>
    <filter id="gtwShortsShadow">
      <feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#000000" flood-opacity="0.15"/>
    </filter>
  </defs>
  <g filter="url(#gtwShortsShadow)">
    <!-- High-waist Shorts Body -->
    <path d="M 150 270 L 250 270 L 262 410 L 212 410 L 200 350 L 188 410 L 138 410 Z" fill="#0284c7"/>
    <!-- Frayed Hem -->
    <path d="M 138 410 Q 163 415 188 410 M 212 410 Q 237 415 262 410" stroke="#e0f2fe" stroke-width="3" stroke-dasharray="3,3"/>
    <!-- Buttons -->
    <circle cx="200" cy="285" r="4" fill="#fef08a"/>
    <circle cx="200" cy="305" r="4" fill="#fef08a"/>
    <circle cx="200" cy="325" r="4" fill="#fef08a"/>
  </g>
</svg>`;

// 8. Parisian Leather Crossbody Bag Overlay SVG
const bagParisianCrossbodySvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 650" width="100%" height="100%">
  <defs>
    <filter id="bagShadow">
      <feDropShadow dx="2" dy="6" stdDeviation="7" flood-color="#000000" flood-opacity="0.22"/>
    </filter>
  </defs>
  <g filter="url(#bagShadow)">
    <!-- Strap across torso -->
    <path d="M 152 165 C 190 230 255 330 275 365" stroke="#78350f" stroke-width="6" stroke-linecap="round" fill="none"/>
    <path d="M 152 165 C 190 230 255 330 275 365" stroke="#fef08a" stroke-width="1.5" stroke-dasharray="4,4" fill="none"/>
    <!-- Crossbody Bag Body at hip -->
    <rect x="255" y="350" width="65" height="52" rx="12" fill="#78350f"/>
    <!-- Flap -->
    <path d="M 255 350 L 320 350 L 320 378 Q 287 388 255 378 Z" fill="#92400e"/>
    <!-- Gold Metallic Clasp -->
    <rect x="281" y="372" width="14" height="12" rx="3" fill="#fef08a"/>
    <circle cx="288" cy="378" r="3" fill="#b45309"/>
  </g>
</svg>`;

// 9. SM Accessories Quilted Shoulder Bag Overlay SVG
const bagSmQuiltedSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 650" width="100%" height="100%">
  <defs>
    <filter id="quiltedShadow">
      <feDropShadow dx="3" dy="6" stdDeviation="7" flood-color="#000000" flood-opacity="0.25"/>
    </filter>
  </defs>
  <g filter="url(#quiltedShadow)">
    <!-- Chain Strap over shoulder -->
    <path d="M 258 170 C 275 220 282 280 278 350" stroke="#fef08a" stroke-width="5" stroke-linecap="round" fill="none"/>
    <!-- Bag Body hanging by hip -->
    <rect x="245" y="340" width="75" height="58" rx="14" fill="#0f172a"/>
    <!-- Quilted Cross Stitch Pattern -->
    <path d="M 245 350 L 320 385 M 245 370 L 305 398 M 260 340 L 320 370" stroke="#334155" stroke-width="1.5"/>
    <path d="M 320 350 L 245 385 M 320 370 L 260 398 M 305 340 L 245 370" stroke="#334155" stroke-width="1.5"/>
    <!-- Gold Turn Lock -->
    <circle cx="282" cy="370" r="7" fill="#fef08a"/>
  </g>
</svg>`;

// 10. Parisian Canvas Tote Bag Overlay SVG
const bagParisianToteSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 650" width="100%" height="100%">
  <defs>
    <filter id="toteShadow">
      <feDropShadow dx="-2" dy="6" stdDeviation="7" flood-color="#000000" flood-opacity="0.2"/>
    </filter>
  </defs>
  <g filter="url(#toteShadow)">
    <!-- Dual Straps in hand/forearm -->
    <path d="M 120 280 C 115 220 128 220 125 280" stroke="#0033ff" stroke-width="4" fill="none"/>
    <path d="M 132 280 C 128 225 140 225 138 280" stroke="#0033ff" stroke-width="4" fill="none"/>
    <!-- Canvas Tote Body -->
    <path d="M 105 280 L 155 280 L 160 375 L 100 375 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
    <!-- Blue Trim Base -->
    <path d="M 100 350 L 160 350 L 160 375 L 100 375 Z" fill="#0033ff"/>
    <!-- Parisian Paris Print -->
    <text x="130" y="320" font-family="Arial, sans-serif" font-size="9" font-weight="bold" fill="#0033ff" text-anchor="middle">PARISIAN</text>
    <text x="130" y="332" font-family="Arial, sans-serif" font-size="7" font-weight="normal" fill="#64748b" text-anchor="middle">EST. 1985</text>
  </g>
</svg>`;

const files = [
  { name: 'model-base.svg', content: modelBaseSvg },
  { name: 'top-baleno-tee.svg', content: topBalenoTeeSvg },
  { name: 'top-smyouth-hoodie.svg', content: topSmYouthHoodieSvg },
  { name: 'top-gtw-crop.svg', content: topGtwCropSvg },
  { name: 'bottom-levis-jeans.svg', content: bottomLevisJeansSvg },
  { name: 'bottom-baleno-shorts.svg', content: bottomBalenoShortsSvg },
  { name: 'bottom-gtw-shorts.svg', content: bottomGtwShortsSvg },
  { name: 'bag-parisian-crossbody.svg', content: bagParisianCrossbodySvg },
  { name: 'bag-sm-quilted.svg', content: bagSmQuiltedSvg },
  { name: 'bag-parisian-tote.svg', content: bagParisianToteSvg },
];

files.forEach((file) => {
  const filePath = path.join(outputDir, file.name);
  fs.writeFileSync(filePath, file.content, 'utf8');
  console.log(`Generated ${filePath}`);
});

console.log('All Virtual Look static SVG assets generated successfully!');
