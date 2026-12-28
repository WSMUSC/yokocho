// Bespoke ukiyo-e / Tokyo twilight SVG scene artwork for Yokocho

export function renderHeroArt() {
  return `
    <svg class="hero-svg" viewBox="0 0 900 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0D1120"/>
          <stop offset="52%" stop-color="#1D223B"/>
          <stop offset="85%" stop-color="#4A2B3D"/>
          <stop offset="100%" stop-color="#221928"/>
        </linearGradient>
        <radialGradient id="moonGlow" cx="76%" cy="32%" r="28%">
          <stop offset="0%" stop-color="#FFE6B3" stop-opacity="0.45"/>
          <stop offset="55%" stop-color="#F5A623" stop-opacity="0.12"/>
          <stop offset="100%" stop-color="#11131C" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="lanternGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FF784E" stop-opacity="0.9"/>
          <stop offset="65%" stop-color="#E5483A" stop-opacity="0.4"/>
          <stop offset="100%" stop-color="#E5483A" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="fujiGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2E3659"/>
          <stop offset="100%" stop-color="#171B2E"/>
        </linearGradient>
      </defs>

      <!-- Dusk sky -->
      <rect width="900" height="240" fill="url(#skyGrad)"/>
      <rect width="900" height="240" fill="url(#moonGlow)"/>

      <!-- Stars -->
      <g fill="#FFF3D6" opacity="0.55">
        <circle cx="95" cy="36" r="1.4"/>
        <circle cx="182" cy="24" r="1.1"/>
        <circle cx="310" cy="42" r="1.5"/>
        <circle cx="435" cy="28" r="1.2"/>
        <circle cx="560" cy="34" r="1.4"/>
        <circle cx="810" cy="40" r="1.3"/>
      </g>

      <!-- Full Harvest Moon -->
      <circle cx="685" cy="74" r="34" fill="#FCE5B6" opacity="0.92"/>
      <circle cx="685" cy="74" r="46" fill="#F5A623" opacity="0.16"/>

      <!-- Traditional stylized ukiyo-e clouds -->
      <g fill="#D98B6C" opacity="0.18">
        <rect x="40" y="64" width="120" height="10" rx="5"/>
        <rect x="75" y="72" width="140" height="8" rx="4"/>
        <rect x="550" y="88" width="150" height="9" rx="4.5"/>
        <rect x="610" y="96" width="115" height="7" rx="3.5"/>
      </g>

      <!-- Mount Fuji silhouette -->
      <path d="M230 215 L425 96 L455 96 L650 215 Z" fill="url(#fujiGrad)"/>
      <!-- Snow cap -->
      <path d="M425 96 L455 96 L486 122 L468 117 L456 128 L441 118 L425 129 L412 117 L394 122 Z" fill="#F7EFE0" opacity="0.88"/>

      <!-- Distant Tokyo rooftops & pagoda -->
      <g fill="#121524">
        <rect x="0" y="158" width="135" height="82"/>
        <path d="M-10 160 Q68 135 148 160 Z"/>
        <!-- Pagoda silhouette right -->
        <rect x="760" y="128" width="76" height="112"/>
        <path d="M742 130 Q798 112 854 130 Z"/>
        <path d="M750 106 Q798 92 846 106 L836 128 L760 128 Z"/>
        <path d="M760 86 Q798 74 836 86 L828 106 L768 106 Z"/>
        <rect x="795" y="54" width="6" height="32"/>
        <!-- Wooden alley buildings foreground -->
        <rect x="135" y="176" width="95" height="64"/>
        <rect x="660" y="172" width="102" height="68"/>
      </g>

      <!-- Warm glowing shoji windows -->
      <g fill="#F5A623" opacity="0.72">
        <rect x="24" y="174" width="26" height="32" rx="2"/>
        <rect x="62" y="174" width="26" height="32" rx="2"/>
        <rect x="152" y="190" width="22" height="26" rx="2"/>
        <rect x="682" y="186" width="24" height="28" rx="2"/>
        <rect x="716" y="186" width="24" height="28" rx="2"/>
      </g>
      <g stroke="#121524" stroke-width="1.5" opacity="0.85">
        <line x1="37" y1="174" x2="37" y2="206"/>
        <line x1="24" y1="190" x2="50" y2="190"/>
        <line x1="75" y1="174" x2="75" y2="206"/>
        <line x1="62" y1="190" x2="88" y2="190"/>
      </g>

      <!-- Lantern wire across the alley -->
      <path d="M-10 22 Q450 86 910 22" fill="none" stroke="#2D3044" stroke-width="2.5"/>

      <!-- Hanging glowing chochin lanterns -->
      ${[
        { x: 118, y: 40, ch: "横", delay: "0s" },
        { x: 255, y: 54, ch: "丁", delay: "0.6s" },
        { x: 645, y: 54, ch: "酒", delay: "0.3s" },
        { x: 782, y: 40, ch: "旅", delay: "0.9s" }
      ]
        .map(
          (l) => `
        <g class="sway-lantern" style="transform-origin: ${l.x}px ${l.y}px; animation-delay: ${l.delay};">
          <circle cx="${l.x}" cy="${l.y + 34}" r="38" fill="url(#lanternGlow)"/>
          <line x1="${l.x}" y1="${l.y}" x2="${l.x}" y2="${l.y + 12}" stroke="#C89B58" stroke-width="2"/>
          <rect x="${l.x - 12}" y="${l.y + 11}" width="24" height="5" rx="2" fill="#1C1E2B"/>
          <rect x="${l.x - 19}" y="${l.y + 15}" width="38" height="44" rx="16" fill="#E84F3F" stroke="#9B231D" stroke-width="1.2"/>
          <path d="M${l.x - 18} ${l.y + 28} Q${l.x} ${l.y + 32} ${l.x + 18} ${l.y + 28}" fill="none" stroke="#8F1E18" stroke-width="1" opacity="0.55"/>
          <path d="M${l.x - 18} ${l.y + 44} Q${l.x} ${l.y + 48} ${l.x + 18} ${l.y + 44}" fill="none" stroke="#8F1E18" stroke-width="1" opacity="0.55"/>
          <text x="${l.x}" y="${l.y + 44}" text-anchor="middle" font-family="'Shippori Mincho', serif" font-size="18" font-weight="700" fill="#FFF4DE">${l.ch}</text>
          <rect x="${l.x - 12}" y="${l.y + 58}" width="24" height="5" rx="2" fill="#1C1E2B"/>
          <line x1="${l.x}" y1="${l.y + 63}" x2="${l.x}" y2="${l.y + 73}" stroke="#F5A623" stroke-width="2.2"/>
        </g>
      `
        )
        .join("")}

      <!-- Bottom dusk fade for crisp text contrast -->
      <rect y="140" width="900" height="100" fill="url(#heroFade)"/>
      <defs>
        <linearGradient id="heroFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#171A29" stop-opacity="0"/>
          <stop offset="100%" stop-color="#171A29" stop-opacity="0.96"/>
        </linearGradient>
      </defs>
    </svg>
  `;
}

export function renderStopScene(stopId) {
  switch (stopId) {
    case "konbini":
      return `
        <svg class="scene-svg" viewBox="0 0 480 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="kSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#0E1726"/>
              <stop offset="100%" stop-color="#1E3548"/>
            </linearGradient>
            <linearGradient id="kGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#FFF2CC" stop-opacity="0.95"/>
              <stop offset="100%" stop-color="#F5C06B" stop-opacity="0.72"/>
            </linearGradient>
          </defs>
          <rect width="480" height="180" fill="url(#kSky)"/>
          <!-- Moon & subtle skyline -->
          <circle cx="408" cy="40" r="18" fill="#FCE8C0" opacity="0.82"/>
          <rect x="0" y="138" width="480" height="42" fill="#121826"/>
          <!-- Konbini building -->
          <rect x="64" y="48" width="290" height="94" rx="4" fill="#1B2436" stroke="#2D3A52" stroke-width="2"/>
          <!-- Classic Konbini tricolor fascia -->
          <rect x="58" y="44" width="302" height="14" rx="3" fill="#38B6A8"/>
          <rect x="58" y="58" width="302" height="7" fill="#F7F1E5"/>
          <rect x="58" y="65" width="302" height="6" fill="#E85D4A"/>
          <!-- Bright interior windows -->
          <rect x="78" y="79" width="115" height="58" rx="3" fill="url(#kGlow)"/>
          <rect x="206" y="79" width="70" height="58" rx="3" fill="#FFF7E2" opacity="0.88"/>
          <rect x="288" y="79" width="52" height="58" rx="3" fill="url(#kGlow)"/>
          <!-- Shelf silhouettes inside -->
          <g fill="#D89246" opacity="0.45">
            <rect x="84" y="96" width="102" height="5" rx="2"/>
            <rect x="84" y="112" width="102" height="5" rx="2"/>
            <rect x="84" y="126" width="102" height="5" rx="2"/>
          </g>
          <!-- Sliding door divider -->
          <line x1="241" y1="79" x2="241" y2="137" stroke="#243147" stroke-width="2.5"/>
          <!-- Glowing vending machine beside store -->
          <rect x="372" y="74" width="46" height="66" rx="4" fill="#E85D4A"/>
          <rect x="377" y="80" width="36" height="34" rx="2" fill="#FFF5DF"/>
          <rect x="380" y="122" width="30" height="10" rx="2" fill="#182030"/>
          <!-- Wet pavement reflection -->
          <ellipse cx="210" cy="156" rx="145" ry="11" fill="#F5C06B" opacity="0.22"/>
          <ellipse cx="395" cy="156" rx="26" ry="7" fill="#E85D4A" opacity="0.25"/>
        </svg>
      `;

    case "station":
      return `
        <svg class="scene-svg" viewBox="0 0 480 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="sSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#0E1529"/>
              <stop offset="65%" stop-color="#1E2D52"/>
              <stop offset="100%" stop-color="#342B4A"/>
            </linearGradient>
          </defs>
          <rect width="480" height="180" fill="url(#sSky)"/>
          <!-- Tokyo evening skyline -->
          <g fill="#121A30">
            <rect x="18" y="64" width="42" height="90"/>
            <rect x="70" y="42" width="38" height="112"/>
            <rect x="120" y="74" width="54" height="80"/>
            <rect x="310" y="50" width="46" height="104"/>
            <rect x="368" y="34" width="44" height="120"/>
            <rect x="422" y="68" width="42" height="86"/>
          </g>
          <!-- Tiny tower windows -->
          <g fill="#F8C957" opacity="0.55">
            <rect x="78" y="52" width="6" height="6"/><rect x="92" y="52" width="6" height="6"/>
            <rect x="78" y="66" width="6" height="6"/><rect x="92" y="66" width="6" height="6"/>
            <rect x="378" y="46" width="6" height="6"/><rect x="394" y="46" width="6" height="6"/>
            <rect x="378" y="62" width="6" height="6"/><rect x="394" y="62" width="6" height="6"/>
          </g>
          <!-- Platform canopy -->
          <path d="M0 32 L480 32 L465 46 L15 46 Z" fill="#172036"/>
          <!-- JR-style station sign -->
          <rect x="186" y="48" width="108" height="34" rx="4" fill="#F7F2E8" stroke="#25314B" stroke-width="2"/>
          <rect x="186" y="74" width="108" height="8" rx="1" fill="#38B6A8"/>
          <text x="240" y="69" text-anchor="middle" font-family="'Shippori Mincho', serif" font-size="16" font-weight="700" fill="#161C2B">新宿駅</text>
          <!-- Yamanote-style commuter train -->
          <rect x="28" y="96" width="424" height="50" rx="8" fill="#DCE4F0"/>
          <rect x="28" y="128" width="424" height="8" fill="#4F8EF7"/>
          <g fill="#FFE4A1">
            <rect x="48" y="105" width="44" height="18" rx="3"/>
            <rect x="104" y="105" width="44" height="18" rx="3"/>
            <rect x="160" y="105" width="44" height="18" rx="3"/>
            <rect x="216" y="105" width="44" height="18" rx="3"/>
            <rect x="272" y="105" width="44" height="18" rx="3"/>
            <rect x="328" y="105" width="44" height="18" rx="3"/>
            <rect x="384" y="105" width="44" height="18" rx="3"/>
          </g>
          <!-- Platform floor & yellow tactile line -->
          <rect x="0" y="146" width="480" height="34" fill="#181F30"/>
          <rect x="0" y="153" width="480" height="5" fill="#F5C044" opacity="0.85"/>
        </svg>
      `;

    case "izakaya":
      return `
        <svg class="scene-svg" viewBox="0 0 480 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="iBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#1A1219"/>
              <stop offset="100%" stop-color="#2E1B1E"/>
            </linearGradient>
            <radialGradient id="iWarm" cx="50%" cy="62%" r="48%">
              <stop offset="0%" stop-color="#FFB85C" stop-opacity="0.72"/>
              <stop offset="100%" stop-color="#2E1B1E" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="480" height="180" fill="url(#iBg)"/>
          <rect width="480" height="180" fill="url(#iWarm)"/>
          <!-- Wooden roof eaves -->
          <path d="M0 36 L480 36 L470 52 L10 52 Z" fill="#140D12"/>
          <!-- Warm wooden lattice interior -->
          <rect x="92" y="52" width="296" height="128" fill="#5A3022"/>
          <rect x="116" y="74" width="248" height="90" fill="#F9C772" opacity="0.82"/>
          <!-- Shoji grid -->
          <g stroke="#4B261A" stroke-width="3">
            <line x1="178" y1="74" x2="178" y2="164"/>
            <line x1="240" y1="74" x2="240" y2="164"/>
            <line x1="302" y1="74" x2="302" y2="164"/>
            <line x1="116" y1="118" x2="364" y2="118"/>
          </g>
          <!-- Parted Indigo Noren Curtains -->
          <g fill="#1E2C4F" stroke="#11192E" stroke-width="2">
            <rect x="116" y="52" width="76" height="58" rx="3"/>
            <rect x="202" y="52" width="76" height="58" rx="3"/>
            <rect x="288" y="52" width="76" height="58" rx="3"/>
          </g>
          <g fill="#F7F1E5" font-family="'Shippori Mincho', serif" font-size="24" font-weight="700" text-anchor="middle">
            <text x="154" y="90">居</text>
            <text x="240" y="90">酒</text>
            <text x="326" y="90">屋</text>
          </g>
          <!-- Glowing Red Chochin Lanterns Left & Right -->
          ${[56, 424]
            .map(
              (cx) => `
            <g>
              <circle cx="${cx}" cy="96" r="42" fill="#E85D4A" opacity="0.28"/>
              <rect x="${cx - 14}" y="62" width="28" height="6" rx="2" fill="#15121A"/>
              <rect x="${cx - 22}" y="67" width="44" height="56" rx="19" fill="#E84F3F" stroke="#9A2018" stroke-width="1.5"/>
              <text x="${cx}" y="103" text-anchor="middle" font-family="'Shippori Mincho', serif" font-size="22" font-weight="700" fill="#FFF4DF">酒</text>
              <rect x="${cx - 14}" y="122" width="28" height="6" rx="2" fill="#15121A"/>
            </g>
          `
            )
            .join("")}
        </svg>
      `;

    case "shrine":
      return `
        <svg class="scene-svg" viewBox="0 0 480 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="mSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#141326"/>
              <stop offset="65%" stop-color="#2B1F3A"/>
              <stop offset="100%" stop-color="#4A2738"/>
            </linearGradient>
          </defs>
          <rect width="480" height="180" fill="url(#mSky)"/>
          <!-- Crescent Moon -->
          <circle cx="385" cy="44" r="18" fill="#FCE5B6"/>
          <circle cx="392" cy="40" r="16" fill="#1C1830"/>
          <!-- Cedar forest silhouettes -->
          <g fill="#121824">
            <polygon points="20,180 65,44 110,180"/>
            <polygon points="75,180 120,62 165,180"/>
            <polygon points="325,180 370,58 415,180"/>
            <polygon points="380,180 425,40 470,180"/>
          </g>
          <!-- Majestic Vermilion Torii Gate -->
          <g fill="#D9453A">
            <!-- Top curved kasagi beam -->
            <path d="M126 52 Q240 68 354 52 L346 66 Q240 78 134 66 Z"/>
            <!-- Second nuki beam -->
            <rect x="150" y="84" width="180" height="11" rx="2"/>
            <!-- Pillars -->
            <rect x="174" y="64" width="16" height="116"/>
            <rect x="290" y="64" width="16" height="116"/>
            <!-- Center tablet -->
            <rect x="228" y="66" width="24" height="26" rx="2" fill="#1C1924" stroke="#F5C06B" stroke-width="1.5"/>
          </g>
          <text x="240" y="84" text-anchor="middle" font-family="'Shippori Mincho', serif" font-size="13" font-weight="700" fill="#F8C957">社</text>
          <!-- Stone Toro Lanterns -->
          ${[118, 362]
            .map(
              (x) => `
            <g>
              <circle cx="${x}" cy="134" r="22" fill="#F5A623" opacity="0.25"/>
              <polygon points="${x - 14},126 ${x},116 ${x + 14},126" fill="#474B5E"/>
              <rect x="${x - 8}" y="126" width="16" height="16" fill="#FDE1A2"/>
              <rect x="${x - 5}" y="142" width="10" height="32" fill="#474B5E"/>
            </g>
          `
            )
            .join("")}
          <!-- Drifting sakura petals -->
          <g fill="#FFB8C9" opacity="0.8">
            <ellipse cx="145" cy="40" rx="5" ry="2.5" transform="rotate(-25 145 40)"/>
            <ellipse cx="320" cy="36" rx="4.5" ry="2.2" transform="rotate(30 320 36)"/>
            <ellipse cx="265" cy="118" rx="4" ry="2" transform="rotate(-15 265 118)"/>
          </g>
        </svg>
      `;

    case "shibuya":
      return `
        <svg class="scene-svg" viewBox="0 0 480 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="bSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#131129"/>
              <stop offset="70%" stop-color="#2A1F4D"/>
              <stop offset="100%" stop-color="#3E2452"/>
            </linearGradient>
          </defs>
          <rect width="480" height="180" fill="url(#bSky)"/>
          <!-- Shibuya Buildings -->
          <g fill="#16162A" stroke="#2D284D" stroke-width="1.5">
            <rect x="24" y="26" width="88" height="114"/>
            <rect x="128" y="42" width="94" height="98"/>
            <rect x="240" y="20" width="106" height="120"/>
            <rect x="362" y="38" width="92" height="102"/>
          </g>
          <!-- Glowing Japanese Vertical Neon Signs -->
          <g font-family="'Noto Sans JP', sans-serif" font-weight="700" font-size="13" text-anchor="middle">
            <rect x="92" y="36" width="24" height="66" rx="4" fill="#FF5F7E"/>
            <text x="104" y="56" fill="#FFF">渋</text><text x="104" y="75" fill="#FFF">谷</text><text x="104" y="94" fill="#FFF">街</text>

            <rect x="148" y="54" width="56" height="36" rx="4" fill="#4F8EF7"/>
            <text x="176" y="77" fill="#FFF" font-size="14">109</text>

            <rect x="258" y="34" width="70" height="44" rx="4" fill="#9B6BFF"/>
            <text x="293" y="61" fill="#FFF6E5" font-size="16">東京</text>

            <rect x="378" y="48" width="24" height="62" rx="4" fill="#F5A623"/>
            <text x="390" y="68" fill="#171422">珈</text><text x="390" y="88" fill="#171422">琲</text>
          </g>
          <!-- Scramble Crossing Road -->
          <rect x="0" y="136" width="480" height="44" fill="#141422"/>
          <g fill="#F7F2E8" opacity="0.72">
            <polygon points="70,176 92,142 112,142 94,176"/>
            <polygon points="130,176 146,142 166,142 154,176"/>
            <polygon points="190,176 202,142 222,142 214,176"/>
            <polygon points="256,176 260,142 280,142 280,176"/>
            <polygon points="318,176 314,142 334,142 342,176"/>
            <polygon points="378,176 368,142 388,142 402,176"/>
          </g>
        </svg>
      `;

    case "onsen":
    default:
      return `
        <svg class="scene-svg" viewBox="0 0 480 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="oSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#0E1324"/>
              <stop offset="100%" stop-color="#22253E"/>
            </linearGradient>
            <linearGradient id="oWater" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#3E8A91"/>
              <stop offset="100%" stop-color="#1E4A59"/>
            </linearGradient>
          </defs>
          <rect width="480" height="180" fill="url(#oSky)"/>
          <!-- Stars & Moon -->
          <circle cx="88" cy="38" r="17" fill="#FCE8C0" opacity="0.88"/>
          <g fill="#FFF3D6" opacity="0.6">
            <circle cx="170" cy="28" r="1.4"/><circle cx="245" cy="40" r="1.2"/>
            <circle cx="320" cy="24" r="1.5"/><circle cx="420" cy="36" r="1.2"/>
          </g>
          <!-- Bamboo fence (takegaki) -->
          <g fill="#3E4B3C" stroke="#222B22" stroke-width="1.5">
            ${Array.from({ length: 16 }, (_, i) => `<rect x="${i * 30}" y="68" width="28" height="58" rx="3"/>`).join("")}
          </g>
          <rect x="0" y="88" width="480" height="5" fill="#232920"/>
          <rect x="0" y="110" width="480" height="5" fill="#232920"/>
          <!-- Hot spring stone rim & steaming water -->
          <rect x="0" y="122" width="480" height="58" fill="url(#oWater)"/>
          <ellipse cx="240" cy="146" rx="180" ry="22" fill="#7AD4D9" opacity="0.18"/>
          <!-- Rising steam wisps -->
          <g fill="none" stroke="#FFF6E5" stroke-width="3" stroke-linecap="round" opacity="0.42">
            <path d="M165 136 Q155 114 170 94 Q182 78 168 62"/>
            <path d="M238 140 Q252 114 236 90 Q224 72 240 54"/>
            <path d="M312 134 Q300 112 316 92 Q328 76 314 60"/>
          </g>
          <!-- Warm wooden Andon lantern -->
          <circle cx="394" cy="108" r="36" fill="#F5A623" opacity="0.28"/>
          <rect x="378" y="88" width="32" height="40" rx="3" fill="#FCE0A6" stroke="#4D2F1E" stroke-width="3"/>
          <line x1="394" y1="88" x2="394" y2="128" stroke="#4D2F1E" stroke-width="2"/>
          <line x1="378" y1="108" x2="410" y2="108" stroke="#4D2F1E" stroke-width="2"/>
          <!-- Floating wooden onsen bucket -->
          <ellipse cx="110" cy="150" rx="22" ry="8" fill="#C9925B" stroke="#784C28" stroke-width="2"/>
        </svg>
      `;
  }
}

export function renderSakuraLayer() {
  const petals = [
    { left: "8%", delay: "0s", dur: "14s", size: "11px" },
    { left: "24%", delay: "3.5s", dur: "17s", size: "9px" },
    { left: "46%", delay: "1.8s", dur: "15s", size: "12px" },
    { left: "68%", delay: "5.2s", dur: "18s", size: "10px" },
    { left: "86%", delay: "2.4s", dur: "16s", size: "11px" }
  ];
  return `
    <div class="sakura-layer" aria-hidden="true">
      ${petals
        .map(
          (p) =>
            `<span class="sakura-petal" style="left:${p.left}; animation-delay:${p.delay}; animation-duration:${p.dur}; width:${p.size}; height:${p.size};"></span>`
        )
        .join("")}
    </div>
  `;
}
