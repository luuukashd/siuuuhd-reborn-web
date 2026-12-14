const $ = id => document.getElementById(id);
const I18N = {
  en: { n1:'Release', n2:'Game modes', n3:'Community', n4:'Trailer', play:'Play now', join:'Join Discord', cdE:'Countdown',
        cdH:'Almost <span class="grad">there.</span>', days:'Days', hours:'Hours', mins:'Minutes', secs:'Seconds', live:'The server is online!',
        modesH:'Everything you <span class="grad">need.</span>', comH:'Become part of <span class="grad">SiuuuHD.</span>',
        comT:'Meet new people, build something of your own in CityBuild and be there live at the big release event.',
        trH:'Watch it <span class="grad">now.</span>', dcH:'Join our Discord.', dcT:'News, giveaways, support and the community – all in one place.',
        s1:'Play on PC, console or mobile', s2:'German & English community', s3b:'14 days', s3:'Free Premium at release',
        foot:'',accept:'Accept',decline:'Decline',imp:'Legal notice',dse:'Privacy',agb:'Terms',ytc:'Accept cookies to load the YouTube video.',settings:'Cookie settings', copyIp:'click to copy', n5:'Wiki', wikiBtn:'Open the Wiki', wikiH:'Everything about the server in the <span class="grad">Wiki.</span>', wikiT:'All commands, ranks, game modes and rules – explained clearly in one place.', wk1:'Commands', wk2:'Ranks & perks', wk3:'Game modes', wk4:'Rules', maint:'We\'re getting ready for the release – the website opens in:', copied:'IP copied!' },
  de: { n1:'Release', n2:'Spielmodi', n3:'Community', n4:'Trailer', play:'Jetzt spielen', join:'Discord beitreten', cdE:'Countdown',
        cdH:'Bald geht\'s <span class="grad">los.</span>', days:'Tage', hours:'Stunden', mins:'Minuten', secs:'Sekunden', live:'Der Server ist online!',
        modesH:'Alles, was du <span class="grad">brauchst.</span>', comH:'Werde Teil von <span class="grad">SiuuuHD.</span>',
        comT:'Triff neue Leute, bau dir in CityBuild etwas Eigenes auf und sei beim großen Release-Event live dabei.',
        trH:'Sieh es dir <span class="grad">an.</span>', dcH:'Komm auf unseren Discord.', dcT:'News, Giveaways, Support und die Community – alles an einem Ort.',
        s1:'Spiel am PC, an der Konsole oder am Handy', s2:'Deutsche & englische Community', s3b:'14 Tage', s3:'Premium gratis zum Release',
        foot:'',accept:'Akzeptieren',decline:'Ablehnen',imp:'Impressum',dse:'Datenschutz',agb:'AGB',ytc:'Akzeptiere Cookies, um das YouTube-Video zu laden.',settings:'Cookie-Einstellungen', copyIp:'klicken zum Kopieren', n5:'Wiki', wikiBtn:'Zum Wiki', wikiH:'Alles zum Server im <span class="grad">Wiki.</span>', wikiT:'Alle Befehle, Ränge, Spielmodi und Regeln – übersichtlich an einem Ort erklärt.', wk1:'Befehle', wk2:'Ränge & Vorteile', wk3:'Spielmodi', wk4:'Regeln', maint:'Wir bereiten den Release vor – die Webseite öffnet in:', copied:'IP kopiert!' }
};
const isVid = p => /\.(mp4|webm)(\?|$)/i.test(p || '');
const ytId = u => ((u || '').match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/) || [])[1];
const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function mediaEl(src, cls = '') {
  if (!src) return '';
  return isVid(src) ? `<video class="${cls}" autoplay muted loop playsinline><source src="${esc(src)}"></video>` : `<img class="${cls}" src="${esc(src)}" alt="">`;
}

let C = {}, L = 'en', slideTimer;
const consent = () => { try { return localStorage.getItem('siuuuhd_consent'); } catch (e) { return null; } };
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); }), { threshold: .12 });

async function loadCfg() {
  try { C = await (await fetch('config.json', { cache: 'no-store' })).json(); } catch (e) { C = {}; }
  try { const p = localStorage.getItem('siuuuhd_preview'); if (p && location.search.includes('preview')) C = JSON.parse(p); } catch (e) {}
}

function renderHero() {
  const h = C.hero || {}, box = $('heroV'); clearInterval(slideTimer);
  if (h.type === 'youtube' && ytId(h.youtube) && consent() === 'yes') {
    const id = ytId(h.youtube);
    box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&showinfo=0&modestbranding=1&playsinline=1&rel=0" allow="autoplay"></iframe>`;
  } else if (h.type === 'images' && (h.images || []).length) {
    box.innerHTML = h.images.map((s, i) => `<img class="slide${i ? '' : ' on'}" src="${esc(s)}" alt="">`).join('');
    let i = 0; const imgs = box.querySelectorAll('img');
    slideTimer = setInterval(() => { imgs[i].classList.remove('on'); i = (i + 1) % imgs.length; void imgs[i].offsetWidth; imgs[i].classList.add('on'); }, 6000);
  } else {
    box.innerHTML = mediaEl(h.src || 'assets/bg.mp4');
  }
  $('relBg').innerHTML = mediaEl(C.releaseBg || '');
}

function render() {
  const T = I18N[L], X = (C.text || {})[L] || {};
  document.documentElement.lang = L;
  document.querySelectorAll('[data-i]').forEach(e => e.textContent = T[e.dataset.i] ?? '');
  document.querySelectorAll('[data-ih]').forEach(e => e.innerHTML = T[e.dataset.ih] ?? '');
  document.querySelectorAll('.lang button').forEach(b => b.classList.toggle('on', b.dataset.l === L));
  $('tagline').textContent = X.tagline || '';
  $('relText').textContent = X.releaseText || ''; $('pillText').textContent = X.releaseText || '';
  $('ip').textContent = C.ip || 'mc.siuuuhd.de';
  for (const id of ['navDc', 'heroDc', 'bandDc']) $(id).href = C.discord || '#';
  const wiki = C.wiki === undefined ? 'https://wiki.siuuuhd.de' : C.wiki;
  document.querySelectorAll('.wikiLink').forEach(a => { if (wiki) { a.href = wiki; a.style.display = ''; } else a.style.display = 'none'; });
  $('wiki').style.display = wiki ? '' : 'none';
  const yid = ytId(C.youtube);
  $('ytBox').innerHTML = !yid ? '' : consent() === 'yes' ? `<iframe style="width:100%;height:100%;border:0;border-radius:26px" src="https://www.youtube-nocookie.com/embed/${yid}" allowfullscreen></iframe>`
    : `<div class="ytph" style="height:100%;border-radius:26px;flex-direction:column;gap:14px"><span>${T.ytc}</span><button class="btn pri" onclick="setConsent('yes')">${T.accept}</button></div>`;
  $('brandName').textContent = (C.brand || {}).name || 'SiuuuHD'; $('brandSub').textContent = (C.brand || {}).sub || '';
  $('footText').textContent = X.footer || '';
  const legal = [['impressum', T.imp], ['datenschutz', T.dse], ['agb', T.agb]].filter(([k]) => (C.legal || {})[k]);
  $('flinks').innerHTML = (C.links || []).map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l[L] || l.en)}</a>`).join('')
    + legal.map(([k, n]) => `<a href="#" onclick="openLegal('${k}');return false">${n}</a>`).join('') + `<a href="#" onclick="showConsent();return false">${T.settings}</a>`;
  $('cText').textContent = X.cookie || ''; $('cYes').textContent = T.accept; $('cNo').textContent = T.decline;
  if (C.showAnnouncement && X.announcement) { $('annText').textContent = X.announcement; $('announce').style.display = 'flex'; } else $('announce').style.display = 'none';
  maintTick();
  document.body.className = 'anim-' + (C.animation || 'slide');
  // modes
  $('modes').innerHTML = '';
  (C.modes || []).forEach((m, i) => {
    const t = m[L] || m.en || m.de || {};
    const row = document.createElement('div'); row.className = 'mode';
    row.innerHTML = `<div class="media rv ${i % 2 ? 'r' : 'l'}">${mediaEl(m.media)}<span class="tag">${esc(t.title)}</span></div>
      <div class="rv ${i % 2 ? 'l' : 'r'} d1"><div class="num">${String(i + 1).padStart(2, '0')}</div><h3>${esc(t.title)}</h3><p class="desc">${esc(t.text)}</p></div>`;
    $('modes').appendChild(row);
  });
  // gallery
  $('gal').innerHTML = (C.gallery || []).map((g, i) => `<figure class="rv d${i % 3}">${mediaEl(g.src)}<figcaption>${esc(g[L] || g.en || '')}</figcaption></figure>`).join('');
  document.querySelectorAll('.rv').forEach(x => io.observe(x));
}

// Wartung: endet automatisch zum Release (C.maintenanceUntilRelease, Standard an)
function setDg(id, v) {
  const el = $(id);
  if (el.children.length !== v.length) el.innerHTML = v.split('').map(c => `<span>${c}</span>`).join('');
  [...v].forEach((c, i) => { const sp = el.children[i]; if (sp.textContent !== c) { sp.textContent = c; sp.classList.remove('tk'); void sp.offsetWidth; sp.classList.add('tk'); } });
}
(function particles() {
  const box = $('mPts'); if (!box) return;
  for (let i = 0; i < 26; i++) {
    const d = document.createElement('i'); d.className = 'pt';
    const sz = 4 + Math.random() * 8;
    d.style.cssText = `left:${Math.random() * 100}%;width:${sz}px;height:${sz}px;animation-duration:${9 + Math.random() * 12}s;animation-delay:${-Math.random() * 20}s;opacity:0;background:${Math.random() < .3 ? '#2f8bff' : '#2ee6f0'}`;
    box.appendChild(d);
  }
})();
function maintTick() {
  const end = new Date(C.release || '2026-12-15T17:00:00+01:00').getTime(), s = (end - Date.now()) / 1000;
  const auto = C.maintenanceUntilRelease !== false, on = C.maintenance && (!auto || s > 0);
  $('maint').style.display = on ? 'flex' : 'none'; if (on) $('consent').style.display = 'none'; document.documentElement.style.overflow = on ? 'hidden' : '';
  if (!on) { if (window._wasM && !consent()) showConsent(); window._wasM = false; return; }
  window._wasM = true;
  const p = n => String(n).padStart(2, '0'), t = Math.max(0, s);
  $('mCd').style.display = auto && s > 0 ? '' : 'none';
  setDg('md', p(Math.floor(t / 86400))); setDg('mh', p(Math.floor(t % 86400 / 3600)));
  setDg('mm', p(Math.floor(t % 3600 / 60))); setDg('ms', p(Math.floor(t % 60)));
  clearTimeout(window._mt); window._mt = setTimeout(maintTick, 1000);
}
function countdown() {
  const target = new Date(C.release || '2026-12-15T17:00:00+01:00').getTime(), p = n => String(n).padStart(2, '0');
  (function t() {
    const s = (target - Date.now()) / 1000;
    if (s <= 0) { $('cd').style.display = 'none'; $('live').style.display = 'block'; return; }
    $('d').textContent = p(Math.floor(s / 86400)); $('h').textContent = p(Math.floor(s % 86400 / 3600));
    $('m').textContent = p(Math.floor(s % 3600 / 60)); $('s').textContent = p(Math.floor(s % 60)); setTimeout(t, 1000);
  })();
}

"SiuuuHD".split('').forEach((c, i) => { const s = document.createElement('span'); s.className = 't'; s.textContent = c; s.style.animationDelay = (i * .07) + 's'; $('title').appendChild(s); });
loadCfg().then(() => {
  const saved = localStorage.getItem('siuuuhd_lang');
  L = saved || C.defaultLang || 'en';
  renderHero(); render(); countdown();
});
document.querySelectorAll('.lang button').forEach(b => b.onclick = () => { L = b.dataset.l; try { localStorage.setItem('siuuuhd_lang', L); } catch (e) {} render(); });
$('ipBtn').onclick = () => { navigator.clipboard?.writeText($('ip').textContent); $('toast').classList.add('on'); setTimeout(() => $('toast').classList.remove('on'), 1500); };
addEventListener('scroll', () => { const y = scrollY; $('nav').classList.toggle('s', y > 40); $('heroV').style.transform = `translateY(${y * .35}px) scale(${1 + y / 2500})`; }, { passive: true });

function openLegal(k) { const T = I18N[L]; $('legalH').textContent = { impressum: T.imp, datenschutz: T.dse, agb: T.agb }[k]; $('legalB').textContent = ((C.legal || {})[k] || {})[L] || ''; $('legal').style.display = 'flex'; }
function showConsent() { if ($('maint').style.display === 'flex') return; $('consent').style.display = 'block'; }
function setConsent(v) { try { localStorage.setItem('siuuuhd_consent', v); } catch (e) {} $('consent').style.display = 'none'; renderHero(); render(); }
$('cYes').onclick = () => setConsent('yes'); $('cNo').onclick = () => setConsent('no');
$('burger').onclick = () => document.querySelector('.links').classList.toggle('open');
document.querySelectorAll('.links a').forEach(a => a.addEventListener('click', () => document.querySelector('.links').classList.remove('open')));
setTimeout(() => { if (!consent()) showConsent(); }, 600);
