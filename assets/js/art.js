/* Modül renkleri ve özgün düz illüstrasyonlar (viewBox 400x260, alt kenara yaslı). */
window.ART = (function () {
  var N = "#29264c", P = "#4844a3", B = "#5a55d6", L = "#c9c7f5", W = "#ffffff", PE = "#ffc99a", PI = "#ffb3b3", G = "#19ca94", Y = "#ffd23f";
  var colors = ["#ff556e", "#8a8fdc", "#4fb4e6", "#00b3a6", "#ff9f5a", "#dd5fbf", "#5b7cfa"];
  function wrap(inner) {
    return '<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMax meet" aria-hidden="true">' + inner + "</svg>";
  }
  var pics = {
    /* 1: Yapay zeka çipi ve veri ağı */
    1: '<circle cx="320" cy="62" r="34" fill="' + PE + '"/>' +
       '<g fill="' + N + '">' + [0, 1, 2, 3].map(function (i) { return '<rect x="' + (138 + i * 34) + '" y="84" width="10" height="26" rx="3"/><rect x="' + (138 + i * 34) + '" y="250" width="10" height="26" rx="3"/>'; }).join("") + "</g>" +
       '<rect x="112" y="104" width="176" height="156" rx="26" fill="' + B + '"/>' +
       '<rect x="138" y="130" width="124" height="104" rx="14" fill="' + N + '"/>' +
       '<g stroke="' + L + '" stroke-width="4" stroke-linecap="round" fill="none"><path d="M164 160 200 188 236 156M164 160 176 212M200 188 176 212M200 188 228 212M236 156 228 212"/></g>' +
       '<g fill="' + W + '"><circle cx="164" cy="160" r="9"/><circle cx="236" cy="156" r="9"/><circle cx="176" cy="212" r="8"/><circle cx="228" cy="212" r="8"/></g><circle cx="200" cy="188" r="12" fill="' + Y + '"/>' +
       '<rect x="40" y="196" width="50" height="44" rx="6" fill="' + PE + '"/><path d="M40 210h50M65 196v14" stroke="' + N + '" stroke-width="3"/>' +
       '<rect x="318" y="208" width="44" height="38" rx="6" fill="' + W + '"/><path d="M318 220h44M340 208v12" stroke="' + N + '" stroke-width="3"/>',
    /* 2: Büyüteç altında süreç akışı */
    2: '<g stroke="' + W + '" stroke-width="5" stroke-dasharray="2 12" stroke-linecap="round"><path d="M70 214H330"/></g>' +
       '<rect x="40" y="186" width="60" height="56" rx="10" fill="' + N + '"/><rect x="170" y="186" width="60" height="56" rx="10" fill="' + W + '"/><rect x="300" y="186" width="60" height="56" rx="10" fill="' + N + '"/>' +
       '<path d="M186 214l10 10 20-22" stroke="' + G + '" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
       '<circle cx="200" cy="112" r="74" fill="' + W + '" fill-opacity=".35" stroke="' + N + '" stroke-width="14"/>' +
       '<rect x="250" y="160" width="26" height="96" rx="13" transform="rotate(-40 263 208)" fill="' + N + '"/>' +
       '<g fill="' + N + '"><rect x="160" y="96" width="22" height="22" rx="4"/><rect x="218" y="96" width="22" height="22" rx="4"/></g><path d="M182 107h36" stroke="' + PI + '" stroke-width="5"/><circle cx="200" cy="107" r="7" fill="#ff556e"/>',
    /* 3: Fabrika ve dijital ikizi */
    3: '<circle cx="80" cy="64" r="30" fill="' + PE + '"/>' +
       '<path d="M30 260V150l40-28v28l40-28v28l40-28v138z" fill="' + N + '"/><rect x="118" y="80" width="18" height="62" fill="' + N + '"/>' +
       '<g fill="' + Y + '"><rect x="54" y="186" width="22" height="22"/><rect x="100" y="186" width="22" height="22"/></g>' +
       '<path d="M250 260V150l40-28v28l40-28v28l40-28v138z" fill="none" stroke="' + W + '" stroke-width="5" stroke-dasharray="10 8" stroke-linejoin="round"/>' +
       '<g fill="none" stroke="' + W + '" stroke-width="4"><rect x="274" y="186" width="22" height="22"/><rect x="320" y="186" width="22" height="22"/></g>' +
       '<g stroke="' + W + '" stroke-width="5" fill="none" stroke-linecap="round"><path d="M160 120q40-40 80 0"/><path d="M240 164q-40 40-80 0"/></g>' +
       '<path d="M232 108l10 14-17 2z" fill="' + W + '"/><path d="M168 176l-10-14 17-2z" fill="' + W + '"/>',
    /* 4: Dünya ve yaprak */
    4: '<circle cx="200" cy="200" r="104" fill="' + B + '"/>' +
       '<path d="M128 150q30-18 52 4t44-6 30 30-22 40-40 10-42-30-22-48z" fill="' + G + '"/><path d="M250 236q20-10 34 6-10 18-30 14z" fill="' + G + '"/>' +
       '<path d="M200 98C200 40 260 10 318 18c4 66-40 108-104 96" fill="' + G + '" stroke="' + N + '" stroke-width="4"/><path d="M214 112C240 74 270 52 300 34" stroke="' + N + '" stroke-width="4" fill="none" stroke-linecap="round"/>' +
       '<g fill="' + W + '"><circle cx="70" cy="88" r="20"/><circle cx="96" cy="80" r="26"/><circle cx="122" cy="92" r="18"/><rect x="60" y="92" width="76" height="18" rx="9"/></g>',
    /* 5: Zirvedeki bayrağa giden yol haritası */
    5: '<path d="M0 260L120 120l70 70 70-110 140 180z" fill="' + P + '"/><path d="M230 126l30-46 26 36-22-8-10 18z" fill="' + W + '"/>' +
       '<path d="M40 252c80-10 40-60 110-70s50-60 110-98" fill="none" stroke="' + W + '" stroke-width="6" stroke-dasharray="4 12" stroke-linecap="round"/>' +
       '<rect x="258" y="28" width="6" height="60" fill="' + N + '"/><path d="M264 30h52l-12 14 12 14h-52z" fill="#ff556e"/>' +
       '<rect x="70" y="190" width="6" height="64" fill="' + N + '"/><path d="M50 196h52l10 10-10 10H50z" fill="' + W + '"/>',
    /* 6: Yükselen çubuklar ve dişli */
    6: '<g fill="' + W + '"><rect x="60" y="180" width="44" height="80"/><rect x="124" y="140" width="44" height="120"/><rect x="188" y="100" width="44" height="160"/><rect x="252" y="56" width="44" height="204" fill="' + G + '"/></g>' +
       '<path d="M60 168 140 124l66 22 92-104" stroke="' + N + '" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M282 32l28 2-4 28z" fill="' + N + '"/>' +
       '<g transform="translate(340 200)"><g fill="' + N + '">' + [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { return '<rect x="-9" y="-50" width="18" height="22" rx="3" transform="rotate(' + a + ')"/>'; }).join("") + '</g><circle r="38" fill="' + N + '"/><circle r="15" fill="' + PI + '"/></g>',
    /* 7: Birlikte öğrenen ekip */
    7: '<g transform="translate(200 42)"><circle r="30" fill="' + Y + '"/><rect x="-14" y="26" width="28" height="18" rx="4" fill="' + W + '"/><g stroke="' + Y + '" stroke-width="5" stroke-linecap="round"><path d="M0-48v-10M40-30l8-6M-40-30l-8-6M48 4h10M-48 4h-10"/></g></g>' +
       '<path d="M40 260c0-70 30-104 76-104s76 34 76 104z" fill="' + L + '"/><circle cx="116" cy="118" r="40" fill="' + N + '"/>' +
       '<path d="M208 260c0-70 30-104 76-104s76 34 76 104z" fill="' + PE + '"/><circle cx="284" cy="118" r="40" fill="' + N + '"/>' +
       '<path d="M164 220q36-26 72 0" stroke="' + W + '" stroke-width="6" fill="none" stroke-linecap="round"/>'
  };
  var extra = {
    glossary: '<rect x="110" y="70" width="180" height="190" rx="10" fill="' + W + '"/><rect x="110" y="70" width="28" height="190" fill="' + L + '"/><g fill="' + N + '"><rect x="160" y="110" width="100" height="12" rx="6"/><rect x="160" y="140" width="80" height="10" rx="5" opacity=".5"/><rect x="160" y="164" width="90" height="10" rx="5" opacity=".5"/><rect x="160" y="196" width="100" height="12" rx="6"/></g>',
    "case": '<rect x="90" y="110" width="220" height="150" rx="14" fill="' + N + '"/><rect x="160" y="80" width="80" height="40" rx="10" fill="none" stroke="' + N + '" stroke-width="12"/><rect x="90" y="166" width="220" height="10" fill="' + Y + '"/><rect x="186" y="156" width="28" height="30" rx="4" fill="' + W + '"/>',
    checklist: '<rect x="120" y="60" width="160" height="200" rx="12" fill="' + W + '"/><g stroke="' + G + '" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M144 104l10 10 18-20M144 154l10 10 18-20M144 204l10 10 18-20"/></g><g fill="' + N + '"><rect x="186" y="100" width="70" height="10" rx="5"/><rect x="186" y="150" width="70" height="10" rx="5"/><rect x="186" y="200" width="54" height="10" rx="5"/></g>'
  };
  return {
    color: function (m) { return colors[(m - 1) % colors.length]; },
    svg: function (m) { return wrap(pics[m] || pics[((m - 1) % 7) + 1]); },
    page: function (k) { return wrap(extra[k]); }
  };
})();
