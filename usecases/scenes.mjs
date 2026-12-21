// The fictional screens annotated in the homepage slideshow.
// Kept as template strings, not .html files, so GitHub Pages never serves them as pages.
export const WIDTH = 760;
export const HEIGHT = 900;

const page = (css, body) => `<!doctype html><html lang="en"><meta charset="utf-8"><style>
*{box-sizing:border-box}html,body{margin:0;width:${WIDTH}px;height:${HEIGHT}px;overflow:hidden}
body{position:relative;font-family:"Segoe UI",Arial,sans-serif;color:#202124;-webkit-font-smoothing:antialiased}
p,h1,h2,h3{margin:0}svg{display:block}${css}</style><body>${body}</body></html>`;

/* ---------- 1. A shop page, annotated with change requests ---------- */
const pot = (color, dark) => `<path d="M62 138h76l-9 50a8 8 0 0 1-8 7H79a8 8 0 0 1-8-7z" fill="${color}"/><path d="M57 128h86v15H57z" fill="${dark}"/>`;
const leaf = (x, y, angle, scale, fill, vein) => `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})"><path d="M0 0C-26-14-28-46 0-70C28-46 26-14 0 0Z" fill="${fill}"/><path d="M0 0V-60M0-18l-12-10M0-18l12-10M0-34l-10-9M0-34l10-9" stroke="${vein}" stroke-width="1.6" fill="none"/></g>`;
const blade = (x, angle, h, fill, edge) => `<g transform="translate(${x} 132) rotate(${angle})"><path d="M-8 0C-12-${h * .5}-8-${h * .8} 0-${h}C8-${h * .8} 12-${h * .5} 8 0Z" fill="${edge}"/><path d="M-4 0C-7-${h * .5}-4-${h * .78} 0-${h * .92}C4-${h * .78} 7-${h * .5} 4 0Z" fill="${fill}"/></g>`;
const plants = {
    snake: blade(82, -13, 84, '#4d7c4a', '#c9cf7a') + blade(118, 14, 88, '#4d7c4a', '#c9cf7a') + blade(91, -5, 112, '#3f6d43', '#d3d67f') + blade(109, 5, 104, '#5b8a50', '#d3d67f') + blade(100, 0, 92, '#356039', '#c9cf7a') + pot('#d98263', '#c46d50'),
    rubber: `<path d="M100 132V44" stroke="#5a4a36" stroke-width="5"/>` + leaf(100, 118, -68, .82, '#2f5b43', '#7fa58a') + leaf(100, 116, 66, .84, '#386a4d', '#8fb399') + leaf(100, 90, -48, .82, '#3e7253', '#8fb399') + leaf(100, 88, 50, .82, '#2f5b43', '#7fa58a') + leaf(100, 66, -10, .84, '#4a8361', '#9cc0a7') + pot('#e9e2d2', '#d8cfba'),
    cactus: `<path d="M78 134V66a22 22 0 0 1 44 0v68z" fill="#5f9467"/><path d="M80 104H66a12 12 0 0 1-12-12V80a8 8 0 0 1 16 0v8h10zM120 92h12V74a8 8 0 0 1 16 0v18a14 14 0 0 1-14 14h-14z" fill="#548a5d"/><path d="M89 58v74M100 54v78M111 58v74" stroke="#87b48c" stroke-width="2" stroke-dasharray="2 7"/><circle cx="100" cy="42" r="8" fill="#e8738a"/><circle cx="92" cy="46" r="6" fill="#f08fa2"/><circle cx="108" cy="46" r="6" fill="#f08fa2"/>` + pot('#3f5a78', '#334b66'),
    fern: [-78, -58, -38, -18, 4, 24, 44, 62, 80].map((a, i) => `<g transform="translate(100 134) rotate(${a})"><path d="M0 0Q${a / 9} -48 ${a / 4} -${92 - Math.abs(a) / 4}" stroke="#4c8b4a" stroke-width="2.5" fill="none"/>${[18, 30, 42, 54, 66, 76].map((y, k) => `<ellipse cx="${a * y / 330 - 8 + k}" cy="${-y}" rx="${10 - k}" ry="3.6" transform="rotate(24 ${a * y / 330 - 8 + k} ${-y})" fill="${i % 2 ? '#6aa75b' : '#5b9a52'}"/><ellipse cx="${a * y / 330 + 8 - k}" cy="${-y}" rx="${10 - k}" ry="3.6" transform="rotate(-24 ${a * y / 330 + 8 - k} ${-y})" fill="${i % 2 ? '#7bb669' : '#68a55c'}"/>`).join('')}</g>`).join('') + pot('#e3b04b', '#cf9a35'),
};
const card = (id, art, tint, name, note, price, tag = '') => `<article class="card"><div class="art" style="background:${tint}">${tag}<svg viewBox="0 0 200 205" width="176" height="180">${plants[art]}</svg></div><h3>${name}</h3><p class="note">${note}</p><div class="buy"><b>${price}</b><span class="add">Add to basket</span></div></article>`;
const webapp = page(`
body{background:#fbfaf6;color:#24352b}
.tabs{height:38px;background:#dfe3e0;display:flex;align-items:flex-end;padding-left:12px;font-size:12px}
.tab{background:#fff;border-radius:9px 9px 0 0;height:30px;width:210px;padding:7px 12px;display:flex;gap:8px;align-items:center}.dot{width:12px;height:12px;border-radius:50% 0;background:#3e7253}
.addr{height:42px;background:#fff;border-bottom:1px solid #e2e4e1;display:flex;align-items:center;gap:15px;padding:0 16px;color:#69736d;font-size:15px}.url{flex:1;background:#eff1ef;border-radius:20px;padding:5px 15px;font-size:12.5px;color:#3a453f}
.nav{height:62px;display:flex;align-items:center;padding:0 34px;gap:26px;font-size:14px}.logo{font:700 24px Georgia,serif;margin-right:auto}
.promo{height:104px;background:#cfe0c8;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px}.promo b{font:700 23px Georgia,serif}.promo span{font-size:14px}
.head{display:flex;justify-content:space-between;align-items:center;padding:22px 34px 16px}.head h1{font:700 29px Georgia,serif}.sort{border:1px solid #cdd3cd;border-radius:7px;padding:7px 12px;font-size:13px;background:#fff}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;padding:0 34px}.art{height:204px;border-radius:12px;display:grid;place-items:center;position:relative}.tag{position:absolute;top:10px;left:10px;background:#24352b;color:#fff;border-radius:20px;font-size:11px;padding:3px 10px}
.card h3{font-size:16.5px;line-height:1.3;margin-top:12px}.note{font-size:13px;color:#6d7a71;margin-top:3px}.buy{display:flex;justify-content:space-between;align-items:center;margin-top:12px}.buy b{font-size:18px}.add{font-size:12.5px;color:#a5ada6;border:1px solid #dfe3de;border-radius:7px;padding:7px 10px;background:#fff}
.row2{margin-top:92px}`,
`<div class="tabs"><div class="tab"><i class="dot"></i>Houseplants | Fernhouse</div></div>
<div class="addr"><span>←</span><span>→</span><span>↻</span><span class="url">staging.fernhouse.example/houseplants</span><span>⋮</span></div>
<div class="nav"><span class="logo">Fernhouse</span><span>Plants</span><span>Pots</span><span>Care guides</span><span>Basket (2)</span></div>
<div class="promo"><b>Free delivery this weekend</b><span>On all orders over $40. No code needed.</span></div>
<div class="head"><h1>Houseplants</h1><span class="sort">Most popular ▾</span></div>
<div class="grid">${card('c1', 'snake', '#f4e6dc', 'Snake plant', 'Low light, low fuss', '$28')}${card('c2', 'rubber', '#e1ebe2', 'Burgundy rubber plant, extra large', 'Bright, indirect light', '$64', '<span class="tag">New</span>')}${card('c3', 'cactus', '#e3e8f0', 'Bishop cactus', 'Full sun', '$19')}</div>
<div class="grid row2">${card('c4', 'fern', '#f7eed6', 'Boston fern', 'Loves humidity', '$24')}${card('c5', 'snake', '#f3e1e4', 'Snake plant, small', 'Low light', '$16')}${card('c6', 'rubber', '#e4ecdd', 'Rubber plant', 'Bright, indirect light', '$38')}</div>`);

/* ---------- 2. A shared document, reviewed ---------- */
const doc = page(`
body{background:#f1f3f6}
.top{background:#fff;padding:12px 18px 8px;display:grid;grid-template-columns:34px 1fr auto;column-gap:12px;align-items:center}.ico{width:28px;height:36px;border-radius:4px;background:#3f6fb5;padding:11px 6px}.ico i{display:block;height:2.5px;background:#fff;margin-bottom:3.5px}
.name{font-size:17px}.menu{font-size:12.5px;color:#50555c;margin-top:4px;word-spacing:9px}.share{background:#cfe2fb;color:#12355f;border-radius:20px;padding:9px 20px;font-size:13.5px;font-weight:600}
.bar{margin:4px 14px 10px;background:#e9eef6;border-radius:20px;height:36px;display:flex;align-items:center;gap:17px;padding:0 18px;font-size:13px;color:#41464d}.bar u,.bar b,.bar i{font-size:14.5px}.sep{width:1px;height:18px;background:#c1c8d2}
.strip{background:#fff;border-bottom:1px solid #dde1e7}
.paper{position:absolute;left:28px;top:122px;width:704px;height:800px;background:#fff;border:1px solid #dadee4;padding:48px 214px 0 54px;font:15px/1.62 Georgia,"Times New Roman",serif;color:#25282c}
h1{font:700 28px/1.2 Georgia,serif;letter-spacing:-.01em}.sub{color:#767c84;font-size:13.5px;margin:6px 0 24px}h2{font:700 18px/1.3 Georgia,serif;margin:24px 0 7px}
table{width:100%;border-collapse:collapse;font-size:14px;margin-top:10px}td{border:1px solid #cbd0d7;padding:7px 11px}td:last-child{text-align:right}tr:first-child td{background:#eef1f5;font-weight:700}tr:last-child td{font-weight:700}`,
`<div class="strip"><div class="top"><div class="ico"><i></i><i></i><i></i></div><div><div class="name">Riverside garden proposal</div><div class="menu">File Edit View Insert Format Tools Help</div></div><span class="share">Share</span></div>
<div class="bar"><span>↶ ↷</span><span>100% ▾</span><i class="sep"></i><span>Normal text ▾</span><i class="sep"></i><span>Georgia ▾</span><i class="sep"></i><span>− 11 +</span><i class="sep"></i><b>B</b><i>I</i><u>U</u><i class="sep"></i><span>≡ ▾</span></div></div>
<div class="paper"><h1>A community garden for Riverside</h1><p class="sub">Proposal to the parks committee, draft 2</p>
<p><span>For quite some time now, many people have been talking about the empty lot on Mill Street.</span> We would like to turn it into 24 shared garden beds.</p>
<h2>Why it matters</h2><p>The lot has been fenced off since 2019. <span>Four hundred homes are within a five-minute walk, and none has a garden.</span></p>
<h2>What it costs</h2><table><tr><td>Item</td><td>Cost</td></tr><tr><td>Raised beds and soil</td><td>$1,850</td></tr><tr><td>Water connection</td><td>$640</td></tr><tr><td>Tools and shed</td><td>$900</td></tr><tr><td>Total</td><td>$3,930</td></tr></table>
<h2>Next steps</h2><p>With approval in March, <span>volunteers can start building in the spring</span> and plant the first beds by early June.</p></div>`);

/* ---------- 3. A poster proof, reviewed ---------- */
const rings = [92, 84, 76, 68, 60, 52].map(r => `<circle cx="220" cy="318" r="${r}" fill="none" stroke="#3a1d3f" stroke-width="1.3" opacity=".55"/>`).join('');
const waves = [0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${220 - (108 - i * 12)}" y="${412 + i * 15}" width="${2 * (108 - i * 12)}" height="${8 - i * .7}" rx="4" fill="#ffd27a" opacity="${.92 - i * .1}"/>`).join('');
const poster = page(`
body{background:#26282c;color:#cfd2d6}
.title{height:40px;background:#1b1d20;display:flex;align-items:center;justify-content:space-between;padding:0 16px;font-size:13px}.title span:last-child{letter-spacing:12px}
.tools{height:46px;background:#303338;display:flex;align-items:center;justify-content:center;gap:28px;font-size:13px;color:#b9bdc3}
.sheet{position:absolute;left:52px;top:114px;box-shadow:0 10px 34px #0009}
.foot{position:absolute;bottom:0;left:0;right:0;height:34px;background:#1b1d20;display:flex;justify-content:space-between;align-items:center;padding:0 16px;font-size:12px;color:#9a9fa6}`,
`<div class="title"><span>harbour-nights_poster_v3.png</span><span>–□×</span></div><div class="tools"><span>−</span><span>64%</span><span>+</span><span>Fit</span><span>Rotate</span><span>Print</span></div>
<svg class="sheet" viewBox="0 0 440 660" width="488" height="732" font-family="Bahnschrift, 'Arial Narrow', sans-serif">
<defs><linearGradient id="sky" x2="0" y2="1"><stop offset="0" stop-color="#2b1846"/><stop offset=".45" stop-color="#8c2f5d"/><stop offset=".8" stop-color="#ee6c4d"/><stop offset="1" stop-color="#f79d5c"/></linearGradient><linearGradient id="sea" x2="0" y2="1"><stop offset="0" stop-color="#46234f"/><stop offset="1" stop-color="#1c1233"/></linearGradient></defs>
<rect width="440" height="660" fill="url(#sky)"/>
<circle cx="220" cy="318" r="100" fill="#ffd27a"/>${rings}<circle cx="220" cy="318" r="33" fill="#ee6c4d"/><circle cx="220" cy="318" r="5" fill="#3a1d3f"/>
<path d="M0 396V362h28v-22h18v22h24v-38h30v38h20v-14h22v48zM440 396v-46h-26v-24h-16v24h-22v-14h-30v28h-24v32z" fill="#341a40"/>
<rect y="394" width="440" height="266" fill="url(#sea)"/>${waves}
<path d="M318 414h64l-13 17h-40zM347 410v-74l31 66zM342 410v-58l-22 50z" fill="#fff3df"/>
<g><text x="14" y="62" font-size="70" font-weight="700" fill="#fff3df" textLength="412" lengthAdjust="spacingAndGlyphs">HARBOUR</text><text x="14" y="126" font-size="70" font-weight="700" fill="#ffd27a" textLength="412" lengthAdjust="spacingAndGlyphs">NIGHTS</text></g>
<text x="220" y="160" text-anchor="middle" font-size="18" fill="#fff3df" letter-spacing="3">LIVE JAZZ ON THE WATER</text>
<g><text x="220" y="566" text-anchor="middle" font-size="30" font-weight="700" fill="#fff3df">SATERDAY 14 AUGUST</text></g>
<g><text x="220" y="596" text-anchor="middle" font-size="19" fill="#5d3a68">Doors 7 pm, Pier 9, free entry</text></g>
<g font-size="10" fill="#fff3df"><circle cx="150" cy="632" r="6" fill="#ffd27a"/><text x="160" y="636">Pier 9 Trust</text><rect x="234" y="626" width="12" height="12" fill="#ee6c4d"/><text x="251" y="636">City Arts Fund</text></g></svg>
<div class="foot"><span>2400 × 3600 px</span><span>3 of 3</span></div>`);

/* ---------- 4. A suspicious email, explained ---------- */
const email = page(`
body{background:#f5f7fb}
.top{height:62px;display:flex;align-items:center;gap:16px;padding:0 18px}.burger{font-size:20px;color:#5b6068}.brand{font-size:20px;color:#4d535b;width:90px}.search{flex:1;background:#e6ebf4;border-radius:24px;padding:11px 20px;font-size:14px;color:#6b7280}.me{width:32px;height:32px;border-radius:50%;background:#7a5fa8;color:#fff;display:grid;place-items:center;font-size:14px}
.rail{position:absolute;top:70px;left:0;width:62px;display:grid;justify-items:center;gap:23px;color:#5b6068}.rail i{width:36px;height:24px;border-radius:13px;display:grid;place-items:center}.rail i:first-child{background:#cfe0fb}
.mail{position:absolute;left:62px;top:66px;right:14px;bottom:0;background:#fff;border-radius:16px 16px 0 0;padding:0 30px}
.acts{height:46px;display:flex;align-items:center;gap:22px;color:#646a73;font-size:13px;margin-left:-6px}.acts span:last-child{margin-left:auto}
h1{font:400 23px/1.3 "Segoe UI";margin:10px 0 20px}.lab{font-size:11.5px;background:#e8eaee;border-radius:4px;padding:2px 7px;margin-left:8px;vertical-align:3px;color:#5b6068}
.from{display:grid;grid-template-columns:44px 1fr auto;align-items:center;font-size:13.5px;column-gap:12px}.av{width:42px;height:42px;border-radius:50%;background:#e08a2c;color:#fff;display:grid;place-items:center;font-size:19px}.from small{font-size:12.5px;color:#666c75}
.letter{margin:88px 0 0 0;border:1px solid #e3e6eb;border-radius:8px;width:430px;overflow:hidden}.band{background:#e08a2c;color:#fff;padding:16px 26px;font-weight:700;font-size:21px;font-style:italic}.in{padding:22px 26px 28px;font-size:15px;line-height:1.6}.in p+p{margin-top:13px}.in .fine{margin-top:24px}.in .fine+.fine{font-size:12.5px;color:#7b818a;margin-top:18px}.btn{display:inline-block;margin-top:20px;background:#e08a2c;color:#fff;font-weight:700;padding:12px 28px;border-radius:5px}
.status{position:absolute;left:0;bottom:0;background:#e9ebef;border:1px solid #c9cdd4;border-radius:0 7px 0 0;font-size:13px;padding:6px 14px;color:#3c4148}
.cursor{position:absolute}`,
`<div class="top"><span class="burger">☰</span><span class="brand">Mailbox</span><span class="search">Search mail</span><span class="me">R</span></div>
<div class="rail">${['M3 5h18v14H3zM3 6l9 7 9-7', 'M12 3l2.7 5.8 6.3.7-4.7 4.3 1.3 6.2-5.6-3.2L6.400 20l1.300-6.200L3 9.500l6.300-.7z', 'M12 4a8 8 0 1 0 .1 0M12 7v5l3 2', 'M4 12l16-8-5 16-3-7z', 'M6 3h9l4 4v14H6z'].map(d => `<i><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#555b64" stroke-width="1.9"><path d="${d}"/></svg></i>`).join('')}</div>
<div class="mail"><div class="acts"><span>←</span><span>Archive</span><span>Report</span><span>Delete</span><span>1 of 2,418</span></div>
<h1>Your parcel is on hold: action required<span class="lab">Inbox</span></h1>
<div class="from"><span class="av">P</span><span><b>Parcelway Delivery</b> <small>&lt;support@parce1way-help.example&gt;</small><br><small>to me ▾</small></span><small>3:12 AM</small></div>
<div class="letter"><div class="band">Parcelway</div><div class="in"><p>Dear customer,</p><p>We could not deliver your parcel because of an unpaid fee of $1.99.</p><p><span>Pay within 2 hours or your parcel will be destroyed.</span></p><span class="btn">Release my parcel</span><p class="fine">Thank you for choosing Parcelway,<br>The Customer Care Team</p><p class="fine">This is an automated message. Please do not reply. Parcels are held for a limited time only.</p></div></div></div>
<svg class="cursor" style="left:262px;top:560px" width="24" height="28" viewBox="0 0 24 28"><path d="M8 13V4a2.200 2.200 0 0 1 4.400 0v7a2 2 0 0 1 3.800.5 2 2 0 0 1 3.600.8 2 2 0 0 1 3 1.700v5c0 5-3 8-8 8-4 0-6-2-8-5l-4.500-6.500c-1-2 1.500-3.500 3-2z" fill="#fff" stroke="#111" stroke-width="1.500"/></svg>
<div class="status">http://track-pw.example/card-details</div>`);

/* ---------- 5. A map, marked up with directions ---------- */
const block = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/>`;
const roads = list => [['#d5d2c8', 3], ['#fff', 0]].map(([color, extra]) => list.map(([d, w]) => `<path d="${d}" stroke="${color}" stroke-width="${w + extra}"/>`).join('')).join('');
const pin = (x, y, color, label, dx = 15) => `<circle cx="${x}" cy="${y}" r="9" fill="${color}" stroke="#fff" stroke-width="2"/><circle cx="${x}" cy="${y}" r="3" fill="#fff"/><text x="${x + dx}" y="${y + 5}" class="poi" fill="${color}" text-anchor="${dx < 0 ? 'end' : 'start'}">${label}</text>`;
const map = page(`
body{background:#efece3}
.find{position:absolute;left:18px;top:18px;width:330px;background:#fff;border-radius:26px;box-shadow:0 2px 8px #0003;padding:13px 20px;font-size:15px;display:flex;justify-content:space-between}
.chips{position:absolute;left:364px;top:24px;display:flex;gap:9px}.chips span{background:#fff;border-radius:18px;box-shadow:0 1px 4px #0003;font-size:12.5px;padding:8px 14px}
.zoom{position:absolute;right:18px;bottom:36px;background:#fff;border-radius:9px;box-shadow:0 2px 6px #0003;font-size:23px;width:38px;text-align:center;line-height:37px;color:#555}
.scale{position:absolute;right:72px;bottom:10px;font-size:11.5px;color:#555}.scale i{display:inline-block;width:70px;height:5px;border:1.5px solid #555;border-top:0;margin-left:7px}
text{font-family:"Segoe UI",Arial;paint-order:stroke;stroke:#fffc;stroke-width:3px;stroke-linejoin:round}.st{font-size:12.5px;fill:#74726a}.poi{font-size:13px;font-weight:600}.area{font-size:15px;font-style:italic;stroke:none}`,
`<svg width="760" height="900" viewBox="0 0 760 900"><rect width="760" height="900" fill="#efece3"/>
<path d="M-10 470C120 430 210 520 350 480S600 380 770 430V545C610 500 500 560 360 592S130 552-10 588Z" fill="#a9d3e8"/>
<path d="M418 612L700 580L716 800L436 806Z" fill="#c5e0b0"/><path d="M480 700q50-42 104-8t72-26" stroke="#e9f2dd" stroke-width="5" fill="none"/><ellipse cx="620" cy="744" rx="42" ry="20" fill="#a9d3e8"/>${[[450, 640], [474, 660], [520, 640], [660, 620], [680, 690], [460, 770], [520, 770], [560, 640], [690, 770]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#9fc986"/>`).join('')}
<g fill="#e0dccf">${block(30, 98, 100, 62)}${block(30, 176, 100, 74)}${block(30, 296, 58, 110)}${block(98, 296, 60, 60)}${block(176, 98, 86, 52)}${block(176, 166, 40, 84)}${block(226, 166, 60, 84)}${block(188, 296, 100, 50)}${block(188, 356, 52, 60)}${block(250, 356, 60, 66)}${block(470, 98, 90, 72)}${block(572, 98, 66, 152)}${block(470, 186, 90, 64)}${block(680, 98, 80, 152)}${block(470, 296, 70, 80)}${block(552, 296, 86, 62)}${block(680, 296, 80, 88)}${block(30, 640, 76, 70)}${block(116, 640, 70, 70)}${block(30, 760, 70, 110)}${block(110, 760, 76, 60)}${block(232, 640, 66, 70)}${block(308, 640, 64, 70)}${block(232, 760, 140, 50)}${block(232, 822, 60, 60)}${block(304, 822, 68, 60)}${block(436, 846, 120, 50)}${block(570, 846, 130, 50)}</g>
<g fill="none" stroke-linecap="round">${roads([['M-10 273H770', 17], ['M152 80V273', 11], ['M172 273V440', 11], ['M368 138V446', 9], ['M658 -10V382', 13], ['M455 80V410', 11], ['M-10 735H402', 15], ['M400 616L404 910', 15], ['M209 620V910', 11], ['M404 826L770 822', 11], ['M-10 616C130 590 250 640 400 616S640 556 770 566', 13], ['M-10 432C100 402 200 470 330 448S590 352 770 398', 13]])}</g>
<path d="M-10 60H770" stroke="#a3a19a" stroke-width="7"/><path d="M-10 60H770" stroke="#f5f3ec" stroke-width="3" stroke-dasharray="13 13"/>
<rect x="296" y="80" width="146" height="58" rx="4" fill="#d3cbe0" stroke="#a99cc2"/>
<path d="M368 452L373 612" stroke="#8d8877" stroke-width="13"/><path d="M368 452L373 612" stroke="#fdfaf0" stroke-width="8"/><path d="M368 452L373 612" stroke="#8d8877" stroke-width="1.500" stroke-dasharray="3 5"/>
<text x="70" y="278" class="st">Station Road</text><text x="560" y="278" class="st">Station Road</text><text x="60" y="740" class="st">Orchard Street</text><text x="66" y="433" class="st" transform="rotate(3 66 433)">North Quay</text><text x="60" y="613" class="st" transform="rotate(1 60 613)">South Quay</text><text transform="translate(407 806) rotate(-90)" class="st">Mill Lane</text>
<text x="120" y="528" class="area" fill="#4c86a3">River Lindle</text><text x="528" y="726" class="area" fill="#4e7d3a">Weir Park</text>
${pin(369, 108, '#6b569a', '')}
<text x="286" y="113" class="poi" fill="#6b569a" text-anchor="end">Lindle Station</text>
${pin(228, 320, '#c9603f', 'Bakery')}${pin(490, 218, '#3c7f8a', 'Library')}${pin(338, 676, '#c9603f', 'Tilda’s Café', -15)}${pin(570, 327, '#5c7390', 'Car park')}</svg>
<div class="find"><span>Lindle</span><span style="color:#777">⌕</span></div><div class="chips"><span>Cafés</span><span>Parking</span><span>Transit</span></div><div class="zoom">+<br>−</div><div class="scale">100 m<i></i></div>`);

export const scenes = { webapp, document: doc, poster, email, map };
