import { SQUARES, MAP } from './data.js';
import * as T from './text.js';
import { watchImages } from './images.js';

const { UI, MOTIFS, WORKSHOPS, PLACES, QUILTS } = T;
const $ = (s, el = document) => el.querySelector(s);
const main = $('#main'), viewer = $('#viewer');

watchImages();

/* ---------- language ---------- */
let lang = 0; // 0 English, 1 Spanish
const saved = () => { try { return localStorage.getItem('qfcr-lang'); } catch { return null; } };
{
  const asked = new URLSearchParams(location.search).get('lang') || saved() || (navigator.language || '').slice(0, 2);
  if (asked === 'es') lang = 1;
}
const t = v => (Array.isArray(v) ? v[lang] : v);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- squares ---------- */
const byN = new Map(SQUARES.map(s => [s.n, s]));
const code = n => 'Q' + String(n).padStart(3, '0');
const url = n => '#square-' + code(n).toLowerCase();
const V = '?v=3'; // raise when an image file changes, so phones do not keep the old one
const small = n => `img/sq/${code(n)}.jpg${V}`, large = n => `img/lg/${code(n)}.jpg${V}`;
const desc = s => (lang ? s.es : s.en);
const title = s => s.title || t(UI.untitled);
const quiltOf = n => QUILTS.find(q => q.cells.includes(n));
const shop = id => WORKSHOPS.find(w => w.id === id);
const GROUPS = [['w1', ['w1']], ['w3', ['w3']], ['w6', ['w6']], ['morganton', ['w4', 'w5']]];
const groupName = id => (id === 'morganton' ? ['Morganton, March 2026', 'Morganton, marzo de 2026'] : shop(id).name);
const quote = s => {
  if (!s.text) return '';
  return { own: s.text, lang: s.lang, tr: s.lang === 'es' ? s.ten : s.lang === 'en' ? s.tes : (lang ? s.tes : s.ten) };
};
const lines = x => esc(x).split('\n').filter(Boolean).map(l => `<p>${l.trim()}</p>`).join('');
const img = (n, size = 'sq', extra = '') =>
  `<img src="${size === 'lg' ? large(n) : small(n)}" alt="${esc(desc(byN.get(n)))}" width="480" height="480" ${extra}>`;
const tile = (n, extra = '') => `<a class="tile" href="${url(n)}" ${extra}>${img(n, 'sq', 'loading="lazy"')}</a>`;

function quiltHTML(q, { current = 0, links = true } = {}) {
  const [a, b, c, d] = q.border;
  const cells = q.cells.map(n => links
    ? `<a class="cell${current === n ? ' on' : ''}" href="${url(n)}" ${current === n ? 'aria-current="true"' : ''}>${img(n, 'sq', 'loading="lazy"')}</a>`
    : `<span class="cell"><img src="${small(n)}" alt="" loading="lazy" width="480" height="480"></span>`).join('');
  return `<div class="quilt${current ? ' locate' : ''}" style="--cols:${q.cols};border-color:${a} ${b} ${c} ${d}">${cells}</div>`;
}

/* ---------- header and footer ---------- */
const NAV = ['squares', 'quilts', 'workshops', 'patterns', 'project', 'team'];
function chrome(route) {
  document.documentElement.lang = lang ? 'es' : 'en';
  $('#skip').textContent = t(UI.skip);
  const section = { square: 'squares', quilt: 'quilts', gallery: 'quilts' }[route] || route;
  $('#top').innerHTML = `<div class="bar">
    <a class="brand" href="#home">Quilting for Community Recovery</a>
    <button class="burger" aria-expanded="false" aria-controls="nav">${t(UI.menu)}</button>
    <nav id="nav" aria-label="${t(UI.menu)}">${NAV.map(k => `<a href="#${k}" ${section === k ? 'aria-current="page"' : ''}>${t(UI[k])}</a>`).join('')}
      <span class="langs"><button data-lang="0" lang="en" aria-pressed="${!lang}">English</button><button data-lang="1" lang="es" aria-pressed="${!!lang}">Español</button></span></nav></div>`;
  $('#foot').innerHTML = `<div class="wrap foot">
    <p class="fname">Quilting for Community Recovery</p>
    <nav aria-label="${t(UI.site)}">${[...NAV, 'gallery'].map(k => `<a href="#${k}">${t(UI[k])}</a>`).join('')}</nav>
    <p>North Carolina State University<br>Universidad de los Andes<br>Appalachian State University</p>
    <p>${t(UI.contact)}<br><a href="mailto:fatellez@ncsu.edu">fatellez@ncsu.edu</a></p>
    <p class="rights">${t(UI.rights)}</p></div>`;
}

/* ---------- pages ---------- */
const head = (h, p) => `<header class="wrap pagehead"><h1 tabindex="-1">${t(h)}</h1>${p ? `<p class="lead">${t(p)}</p>` : ''}</header>`;
// A titled section: heading in the left column, content in the right.
const block = (h, html, extra = '') => `<section class="wrap block ${extra}"><h2>${t(h)}</h2><div>${html}</div></section>`;
// Title in the language of the page, for running text and captions.
const localTitle = s => (!s.title ? t(UI.untitled) : (s.tl === 'es') === !!lang ? s.title : s.tt);
const year = s => (['w1', 'w3'].includes(s.w) ? 2025 : 2026);
const caption = s => `<span class="cap"><i>${esc(localTitle(s))}</i>, ${year(s)}<small>${PLACES[shop(s.w).place].name}, ${code(s.n)}</small></span>`;
const work = (n, size = 'sq') => `<a class="work" href="${url(n)}">${img(n, size, 'loading="lazy"')}${caption(byN.get(n))}</a>`;
const WIDE = { hero: 2400, 'detail-b': 2200 }; // these also have a smaller file for phones
const detailOf = (file, n) => `<figure class="bleed"><a href="${url(n)}"><img src="img/ph/${file}.jpg${V}" ${WIDE[file] ? `srcset="img/ph/${file}-m.jpg${V} 1600w, img/ph/${file}.jpg${V} ${WIDE[file]}w" sizes="(max-width: 720px) 530px, 100vw"` : ''} alt="${t(UI.detail)} ${code(n)}. ${esc(desc(byN.get(n)))}"></a>
  <figcaption class="wrap">${t(UI.detail)} <a href="${url(n)}"><i>${esc(localTitle(byN.get(n)))}</i></a>, ${year(byN.get(n))}. ${PLACES[shop(byN.get(n).w).place].name}</figcaption></figure>`;

function home() {
  const H = T.HOME, s = byN.get(H.statement), q = quote(s), own = (q.lang === 'es') === !!lang;
  // The opening of the statement, up to and including the sentence about dawn.
  const open = (own ? q.own : q.tr).split('. ').slice(0, 2).join('. ').split(':')[0] + '.';
  return `<section class="title"><div class="wrap"><h1 tabindex="-1">Quilting for Community Recovery</h1><p class="sub">${t(H.sub)}</p>
      <p class="dates">${t(H.dates)}<br>${t(H.where)}</p></div>${detailOf('hero', H.hero)}</section>
    ${block(H.aboutH, `<p class="lead">${t(H.intro)}</p><p>${t(H.intro2)}</p><p><a class="more" href="#project">${t(H.more)}</a></p>`)}
    <section class="wrap"><h2>${t(H.worksH)}</h2><div class="works">${H.works.map(n => work(n, 'lg')).join('')}</div><p><a class="more" href="#squares">${t(H.cta)}</a></p></section>
    <section class="gray"><div class="wrap statement"><a href="${url(s.n)}">${img(s.n, 'lg', 'loading="lazy"')}</a>
      <div><blockquote>${esc(open)}</blockquote><p><a href="${url(s.n)}"><i>${esc(localTitle(s))}</i></a>, ${year(s)}. ${PLACES[shop(s.w).place].name}${own ? '' : `<br><span class="meta">${t(UI.transFrom)}</span>`}</p></div></div></section>
    <section class="wrap"><h2>${t(H.quiltsH)}</h2><div class="five">${QUILTS.map(k => `<a href="#quilt-${k.id}">${quiltHTML(k, { links: false })}<span class="cap">${t(k.name)}<small>${k.cells.length} ${t(UI.count)}</small></span></a>`).join('')}</div>
      <p class="mores"><a class="more" href="#quilts">${t(H.quiltsCta)}</a><a class="more" href="#gallery">${t(H.galleryCta)}</a></p></section>
    ${block(H.patternsH, `<p class="lead">${t(H.patternsP)}</p><ul class="index">${T.PATTERNS.items.map(p => `<li><a href="#pattern-${p.id}">${t(p.h)}</a></li>`).join('')}</ul><p><a class="more" href="#patterns">${t(H.patternsCta)}</a></p>`)}`;
}

const filter = { group: '', motif: '', words: false, view: 'grid' };
const matches = () => SQUARES.filter(s =>
  (!filter.group || GROUPS.find(g => g[0] === filter.group)[1].includes(s.w)) &&
  (!filter.motif || s.tags.includes(filter.motif)) && (!filter.words || s.text));

function squares() {
  const P = T.SQUARES_PAGE;
  const opt = (v, l, cur) => `<option value="${v}" ${cur === v ? 'selected' : ''}>${t(l)}</option>`;
  return `${head(P.h, P.p)}<div class="wrap"><div class="filters">
    <label>${t(UI.community)}<select data-f="group">${opt('', UI.all, filter.group)}${GROUPS.map(g => opt(g[0], groupName(g[0]), filter.group)).join('')}</select></label>
    <label>${t(UI.motif)}<select data-f="motif">${opt('', UI.all, filter.motif)}${Object.entries(MOTIFS).map(([k, l]) => opt(k, l, filter.motif)).join('')}</select></label>
    <label class="check"><input type="checkbox" data-f="words" ${filter.words ? 'checked' : ''}>${t(UI.withWords)}</label>
    <div class="seg" role="group"><button data-view="grid">${t(UI.grid)}</button><button data-view="list">${t(UI.list)}</button><button data-play>${t(UI.play)}</button></div></div><div id="results"></div></div>`;
}
function results() {
  const box = $('#results'); if (!box) return;
  const list = matches();
  document.querySelectorAll('[data-view]').forEach(b => b.setAttribute('aria-pressed', b.dataset.view === filter.view));
  $('[data-play]').disabled = !list.length;
  const any = filter.group || filter.motif || filter.words;
  box.innerHTML = `<p class="count" role="status">${list.length ? `${list.length} ${t(list.length === 1 ? UI.count1 : UI.count)}` : t(UI.none)}${any ? ` <button class="link" data-reset>${t(UI.reset)}</button>` : ''}</p>` + (filter.view === 'grid'
    ? `<div class="grid">${list.map(s => work(s.n)).join('')}</div>`
    : `<ul class="rows">${list.map(s => `<li><a href="${url(s.n)}">${img(s.n, 'sq', 'loading="lazy"')}<b>${esc(localTitle(s))}</b><span>${esc(desc(s))}</span><small>${t(shop(s.w).name)}<br>${code(s.n)}</small></a></li>`).join('')}</ul>`);
}

function square(n) {
  const s = byN.get(n); if (!s) return missing();
  const i = SQUARES.indexOf(s), L = SQUARES.length;
  const pn = SQUARES[(i + L - 1) % L].n, nn = SQUARES[(i + 1) % L].n;
  const q = quote(s), quilt = quiltOf(n), w = shop(s.w);
  const l = q && q.lang === 'mix' ? '' : q.lang;
  const words = q ? `<section><h2>${t(UI.words)}</h2><blockquote ${l ? `lang="${l}"` : ''}>${lines(q.own)}</blockquote>
    <details ${(l === 'es') === !!lang ? '' : 'open'}><summary>${t(UI.trans)}</summary>${lines(q.tr)}</details></section>` : '';
  return `<article><div class="stagebox"><button class="big" data-view-square="${n}" aria-label="${t(UI.zoom)}">${img(n, 'lg')}</button></div>
    <div class="wrap crumbs"><a href="#squares">${t(UI.back)}</a><span class="pn"><a href="${url(pn)}">${t(UI.prev)}</a><a href="${url(nn)}">${t(UI.next)}</a></span></div>
    <div class="wrap object"><div class="label"><h1 tabindex="-1" ${s.tl ? `lang="${s.tl}"` : ''}>${esc(title(s))}</h1>
        ${s.tt ? `<p class="tt" lang="${s.tl === 'es' ? 'en' : 'es'}">${esc(s.tt)}</p>` : ''}
        <p>${year(s)}<br>${t(UI.object)}</p>
        <dl><dt>${t(UI.made)}</dt><dd>${t(w.partner)}, ${PLACES[w.place].name}, ${t(w.date)}</dd>
        <dt>${t(UI.installed)}</dt><dd>${quilt ? `<a href="#quilt-${quilt.id}">${t(quilt.name)}</a>` : t(UI.notInQuilt)}</dd>
        ${s.tags.length ? `<dt>${t(UI.alsoWith)}</dt><dd>${s.tags.map(k => `<button class="link" data-tag="${k}">${t(MOTIFS[k])}</button>`).join(', ')}</dd>` : ''}
        <dt>${t(UI.number)}</dt><dd>${code(n)}</dd></dl></div>
      <div class="texts">${words}<section><h2>${t(UI.what)}</h2><p>${esc(desc(s))}</p></section></div></div>
    ${s.sketch ? block(UI.sketch, `<figure class="sketch"><img src="img/sk/${code(n)}.jpg${V}" alt="${t(UI.sketch)}, ${code(n)}" loading="lazy"><figcaption>${t(UI.sketchNote)}</figcaption></figure>`) : ''}
    ${quilt ? block(UI.place, `<div class="mini">${quiltHTML(quilt, { current: n })}</div>`) : ''}</article>`;
}

function quilts() {
  const P = T.QUILTS_PAGE;
  return `${head(P.h, P.p)}<div class="wrap"><p class="note">${t(P.note)} ${t(P.tap)}</p><p><a class="more" href="#gallery">${t(T.HOME.galleryCta)}</a></p></div>
    ${QUILTS.map(q => `<section class="qrow" id="q-${q.id}"><div class="qwall"><div class="qbox" style="--c:${q.cols};--r:${Math.ceil(q.cells.length / q.cols)}">${quiltHTML(q)}</div></div>
      <div class="wrap qtext"><h2 tabindex="-1">${t(q.name)}</h2><p>${t(q.text)}</p><p class="hoverline" aria-hidden="true"></p></div></section>`).join('')}`;
}

function map() {
  const pins = Object.entries(PLACES).map(([k, p]) => {
    const [x, y] = MAP.pins[k];
    return `<a href="#place-${k}" aria-label="${p.name}: ${t(p.line)}"><circle class="pin" cx="${x}" cy="${y}" r="9"/><text x="${x + 20}" y="${y + 10}">${p.name}</text></a>`;
  }).join('');
  return `<svg class="map" viewBox="0 0 1000 570" role="group" aria-label="${t(T.WORKSHOPS_PAGE.mapAlt)}"><path class="land" d="${MAP.state}"/><path class="lines" d="${MAP.lines}"/>${pins}</svg>`;
}

function workshops() {
  const P = T.WORKSHOPS_PAGE;
  const strip = w => SQUARES.filter(s => s.w === w.id).map(s => tile(s.n)).join('');
  return `${head(P.h, P.p)}
    ${block(P.momentsH, `<div class="moments">${P.moments.map(m => `<figure><img src="img/ph/${m.img}.jpg${V}" alt="${esc(t(m.alt))}" loading="lazy"><figcaption><h3>${t(m.h)}</h3><p>${t(m.p)}</p></figcaption></figure>`).join('')}</div>`, 'stack')}
    ${block(P.mapH, `${map()}<ul class="places">${Object.entries(PLACES).map(([k, p]) => `<li><h3>${p.name}</h3><p>${t(p.partner)}</p><p class="meta">${t(p.line)}</p></li>`).join('')}</ul>`)}
    <section class="wrap"><h2>${t(P.sessionsH)}</h2>${WORKSHOPS.map(w => `<article class="session" data-place="${w.place}"><div><h3 tabindex="-1">${PLACES[w.place].name}</h3><p>${t(w.date)}</p></div><div><p>${t(w.text)}</p><p class="meta">${t(w.partner)}${w.people ? `<br>${w.people} ${t(UI.participants)}` : ''}</p>
      ${w.n ? `<div class="strip" tabindex="0" role="group" aria-label="${t(w.name)}">${strip(w)}</div>` : ''}</div></article>`).join('')}</section>`;
}

let found = 'water';
function finder() {
  const box = $('#finder'); if (!box) return;
  document.querySelectorAll('[data-find]').forEach(b => b.setAttribute('aria-pressed', b.dataset.find === found));
  box.innerHTML = GROUPS.map(([id, ws]) => {
    const list = SQUARES.filter(s => ws.includes(s.w)), hit = list.filter(s => s.tags.includes(found));
    return `<div class="fgroup"><h3>${t(groupName(id))}</h3><p>${hit.length} ${t(UI.of)} ${list.length}</p><div class="fgrid">${list.map(s =>
      s.tags.includes(found) ? tile(s.n) : '<span class="off" aria-hidden="true"></span>').join('')}</div></div>`;
  }).join('');
}

function patterns() {
  const P = T.PATTERNS;
  const cmp = (w, tag) => `<div class="cmp"><p>${t(MOTIFS[tag])}</p><div>${SQUARES.filter(s => s.w === w && s.tags.includes(tag)).map(s => tile(s.n)).join('')}</div></div>`;
  return `${head(P.h, P.p)}${detailOf('detail-a', 34)}
    ${P.items.map(p => `<section class="wrap pat" id="p-${p.id}"><h2 tabindex="-1">${t(p.h)}</h2><div><p class="lead">${t(p.p)}</p><div class="trio">${p.ex.map(n => work(n)).join('')}</div></div></section>`).join('')}
    <section class="gray"><div class="wrap"><h2>${t(P.findH)}</h2><p>${t(P.findP)}</p><div class="chips">${Object.entries(MOTIFS).map(([k, l]) => `<button data-find="${k}">${t(l)}</button>`).join('')}</div>
      <div id="finder" class="finder" aria-live="polite"></div><p class="meta">${t(P.findNote)}</p></div></section>
    ${block(P.timeH, `<p>${t(P.timeP)}</p><div class="then">${['w1', 'w6'].map(w => `<div><h3>${t(shop(w).name)}</h3>${cmp(w, 'rain')}${cmp(w, 'sun')}</div>`).join('')}</div>`)}
    ${block(P.lessonsH, `<div class="cols">${P.lessons.map(([h, p]) => `<div><h3>${t(h)}</h3><p>${t(p)}</p></div>`).join('')}</div>`)}`;
}

function project() {
  const P = T.PROJECT;
  const three = list => `<div class="cols three">${list}</div>`;
  return `${head(P.h, P.q)}${detailOf('detail-b', 19)}
    ${block(P.essayH, P.body.map(p => `<p>${t(p)}</p>`).join(''))}
    ${block(P.phasesH, three(P.phases.map(([h, d, p]) => `<div><h3>${t(h)}</h3><p class="meta">${t(d)}</p><p>${t(p)}</p></div>`).join('')))}
    ${block(P.framesH, three(P.frames.map(([h, p]) => `<div><h3>${t(h)}</h3><p>${t(p)}</p></div>`).join('')))}
    ${block(P.careH, `<p>${t(P.care)}</p>`)}
    ${block(P.talksH, `<ul class="talks">${P.talks.map(([y, n, w]) => `<li><span>${y}</span><div><i>${n}</i><br><span class="meta">${t(w)}</span></div></li>`).join('')}</ul>`)}
    ${block(P.refsH, `<ul class="refs">${P.refs.map(([r, u]) => `<li>${r}${u ? ` <a href="${u}" target="_blank" rel="noopener">${u.replace('https://', '')}</a>` : ''}</li>`).join('')}</ul>`)}`;
}

function team() {
  const P = T.TEAM;
  return `${head(P.h, P.p)}<section class="wrap people">${P.people.map(p => `<article><img src="img/ph/${p.img}.jpg${V}" alt="${p.n}" width="470" height="470"><h2>${p.n}</h2><p class="meta">${t(p.r)}</p><p>${t(p.t)}</p>
      <p><a href="mailto:${p.mail}">${p.mail}</a>${p.link ? `<br><a href="${p.link}" target="_blank" rel="noopener">LinkedIn</a>` : ''}</p></article>`).join('')}</section>
    ${block(P.partnersH, `<div class="cols">${P.partners.map(([n, c, d]) => `<div><h3>${t(n)}</h3><p class="meta">${c}, NC</p><p>${t(d)}</p></div>`).join('')}</div>`)}
    ${[[P.thanksH, P.thanks], [P.fundH, P.fund], [P.citeH, P.cite], [P.aboutH, P.about]].map(([h, p]) => block(h, `<p>${t(p)}</p>`)).join('')}`;
}

const gallery = () => { const R = T.ROOM; return `<section class="room"><div id="stage"><p class="roommsg" role="status">${t(R.loading)}</p></div>
  <div class="roombar"><div><h1 tabindex="-1">${t(R.h)}</h1><p>${t(R.help)} ${t(R.note)}</p></div><div class="roombtns" id="roombtns"></div></div></section>`; };
const missing = () => `<div class="wrap pagehead"><h1 tabindex="-1">${t(UI.notFound)}</h1><p><a class="more" href="#home">${t(UI.home)}</a></p></div>`;

/* ---------- router ---------- */
let stopRoom = null, first = true;
function route(keepScroll) {
  if (stopRoom) { stopRoom(); stopRoom = null; }
  if (viewer.open) closeViewer();
  const h = (location.hash.slice(1) || 'home').toLowerCase();
  if (h === 'main') return;
  const [name, arg] = h.split(/-(.*)/);
  const pages = { home, squares, quilts, workshops, patterns, project, team, gallery, quilt: quilts, place: workshops, pattern: patterns };
  const n = name === 'square' ? parseInt((arg || '').slice(1), 10) : 0;
  chrome({ place: 'workshops', pattern: 'patterns' }[name] || name);
  document.body.dataset.page = name;
  main.innerHTML = name === 'square' ? square(n) : (Object.hasOwn(pages, name) ? pages[name] : missing)();
  results(); finder();
  const h1 = $('h1', main);
  const label = name === 'square' && byN.has(n) ? `${title(byN.get(n))} (${code(n)})` : name === 'home' ? '' : h1.textContent;
  document.title = label ? `${label} | Quilting for Community Recovery` : 'Quilting for Community Recovery';
  if (!keepScroll) {
    const target = name === 'quilt' ? $('#q-' + CSS.escape(arg || '')) : name === 'pattern' ? $('#p-' + CSS.escape(arg || '')) : name === 'place' ? $(`[data-place="${CSS.escape(arg || '')}"]`) : null;
    if (target) { target.scrollIntoView(); $('[tabindex="-1"]', target)?.focus({ preventScroll: true }); }
    else { scrollTo(0, 0); if (!first) h1.focus({ preventScroll: true }); }
  }
  first = false;
  if (name === 'gallery') {
    const stage = $('#stage');
    import('./room.js').then(m => { if (stage.isConnected) stopRoom = m.start({ stage, bar: $('#roombtns'), t, text: T.ROOM, UI, quilts: QUILTS, small, label: k => localTitle(byN.get(k)), open: openViewer }); })
      .catch(() => { stage.innerHTML = `<p class="roommsg">${t(T.ROOM.fail)} <a href="#quilts">${t(UI.quilts)}</a></p>`; });
  }
}

/* ---------- full-screen viewer ---------- */
let vList = [], vAt = 0, timer = 0;
function drawViewer() {
  const s = byN.get(vList[vAt]), q = quote(s), many = vList.length > 1;
  const show = q ? ((q.lang === 'es') === !!lang || q.lang === 'mix' ? q.own : q.tr) : desc(s);
  viewer.innerHTML = `<div class="vtop"><span>${vAt + 1} / ${vList.length}</span><span>${many ? `<button data-v="play" aria-pressed="${!!timer}">${t(timer ? UI.pause : UI.auto)}</button>` : ''}<button data-v="close">${t(UI.close)}</button></span></div>
    <div class="vimg">${img(s.n, 'lg')}</div><div class="vcap"><h2>${esc(localTitle(s))}</h2><p>${year(s)}. ${PLACES[shop(s.w).place].name}</p><div>${lines(show)}</div><p class="vnav">${many ? `<button data-v="prev">${t(UI.prev)}</button><button data-v="next">${t(UI.next)}</button>` : ''}<a href="${url(s.n)}" data-v="close">${t(UI.open)}</a></p></div>`;
  const nx = new Image(); nx.src = large(vList[(vAt + 1) % vList.length]);
}
function step(d) { vAt = (vAt + d + vList.length) % vList.length; drawViewer(); }
function stopPlay() { clearInterval(timer); timer = 0; }
function openViewer(list, n) { vList = list; vAt = Math.max(0, list.indexOf(n)); drawViewer(); if (!viewer.open) viewer.showModal(); }
function closeViewer() { stopPlay(); viewer.close(); }
viewer.addEventListener('close', stopPlay);
viewer.addEventListener('click', e => {
  const b = e.target.closest('[data-v]'); if (!b) return;
  const a = b.dataset.v;
  if (a === 'close') return closeViewer();
  if (a === 'play') { if (timer) stopPlay(); else timer = setInterval(() => step(1), 6000); drawViewer(); }
  else { if (timer) stopPlay(); step(a === 'next' ? 1 : -1); }
  $(`[data-v="${a}"]`, viewer)?.focus();
});
viewer.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') step(1); else if (e.key === 'ArrowLeft') step(-1);
});
let sx = null;
viewer.addEventListener('touchstart', e => { sx = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
viewer.addEventListener('touchend', e => { if (sx === null || vList.length < 2) return; const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 60) step(d < 0 ? 1 : -1); });

/* ---------- events ---------- */
document.addEventListener('click', e => {
  const el = e.target.closest('button, a'); if (!el) return;
  const d = el.dataset;
  if (el.id === 'skip') { e.preventDefault(); main.focus(); }
  else if (d.lang) { lang = +d.lang; try { localStorage.setItem('qfcr-lang', lang ? 'es' : 'en'); } catch { /* private mode */ } route(true); $(`[data-lang="${lang}"]`).focus({ preventScroll: true }); }
  else if (el.classList.contains('burger')) { const o = $('#top').classList.toggle('open'); el.setAttribute('aria-expanded', o); }
  else if (d.view) { filter.view = d.view; results(); }
  else if ('play' in d) openViewer(matches().map(s => s.n));
  else if ('reset' in d) { Object.assign(filter, { group: '', motif: '', words: false }); main.innerHTML = squares(); results(); $('[data-f]').focus(); }
  else if (d.viewSquare) openViewer(SQUARES.map(s => s.n), +d.viewSquare);
  else if (d.tag) { Object.assign(filter, { group: '', motif: d.tag, words: false }); location.hash = 'squares'; }
  else if (d.find) { found = d.find; finder(); }
  else if (el.closest('#nav')) $('#top').classList.remove('open');
});
document.addEventListener('change', e => {
  const f = e.target.dataset.f; if (!f) return;
  filter[f] = f === 'words' ? e.target.checked : e.target.value; results();
});
for (const ev of ['mouseover', 'focusin']) document.addEventListener(ev, e => {
  const c = e.target.closest?.('.qrow .cell'); if (!c) return;
  const n = parseInt(c.getAttribute('href').slice(-3), 10);
  $('.hoverline', c.closest('.qrow')).textContent = `${localTitle(byN.get(n))}, ${code(n)}`;
});
addEventListener('hashchange', () => route());
route();
