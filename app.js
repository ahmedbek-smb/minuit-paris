(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
  const I = {
    logo: '<path d="M12 6v12M17.196 9 6.804 15M6.804 9l10.392 6"/>', down: '<path d="m6 9 6 6 6-6"/>', up: '<path d="m18 15-6-6-6 6"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6h4"/>', head: '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>', pin: '<path d="M20 10c0 5-5.5 10.2-7.4 11.8a1 1 0 0 1-1.2 0C9.5 20.2 4 15 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    note: '<circle cx="8" cy="18" r="4"/><path d="M12 18V2l7 4"/>', pause: '<rect x="14" y="3" width="5" height="18" rx="1"/><rect x="5" y="3" width="5" height="18" rx="1"/>', play: '<path d="M6 4v16l14-8z" fill="currentColor"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>', filter: '<path d="M10 5H3M12 19H3M14 3v4M16 17v4M21 12h-9M21 19h-5M21 5h-7M8 10v4M8 12H3"/>',
    star: '<path d="m12 2 3 6.6 7 .9-5.200 4.900 1.400 7.100L12 18l-6.200 3.500 1.400-7.100L2 9.500l7-.9z"/>', ticket: '<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2ZM13 5v2M13 17v2M13 11v2"/>',
    cup: '<path d="M10 14.700V17l-3 3v2M14 14.700V17l3 3v2M4 22h16M18 9V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v6a6 6 0 0 0 12 0M6 10H4.500A2.500 2.500 0 0 1 2 7.500V5a1 1 0 0 1 1-1h3M18 10h1.500A2.500 2.500 0 0 0 22 7.500V5a1 1 0 0 0-1-1h-3"/>', x: '<path d="M18 6 6 18M6 6l12 12"/>'
  };
  const ic = (n, w = 2) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
  const eur = p => p.toLocaleString('fr-FR', { minimumFractionDigits: Number.isInteger(p) ? 0 : 2 }) + ' €';
  const main = $('main'), dlg = $('dialog'), art = $('article');
  const styles = ['Tous', ...['Techno', 'Acid', 'Trance', 'Hardcore'].filter(s => PARTIES.some(p => p.genre.toLowerCase().includes(s.toLowerCase())))];
  const F = { style: 'Tous', max: 100, size: '', order: 'heavy' };
  // Tailles : XS moins de 200 personnes, S 200 à 399, M 400 à 799, L 800 à 1 999, XL 2 000 et plus.
  const sizes = { XS: 'moins de 200', S: '200 à 399', M: '400 à 799', L: '800 à 1 999', XL: '2 000 et plus' };
  const size = p => p.size ? `<b class="size" title="Taille de la salle"><i>${p.size[0]}</i>~${p.size[1]} pers.</b>` : '<b class="size"><i>?</i>Taille inconnue</b>';
  let id = PARTIES[0].id, paused = false, busy = false, msg = '', S = {}, wheelAt = 0, y0 = 0;

  const where = p => p.town || `Paris ${p.arr}${p.arr === 1 ? 'ᵉʳ' : 'ᵉ'}`;
  // La moyenne d'une soirée reste cachée tant qu'on ne l'a pas notée : l'ordre ne doit rien révéler non plus.
  const known = p => S[p.id]?.mine != null ? S[p.id] : null;
  const byVote = (a, b) => (known(b)?.avg ?? -1) - (known(a)?.avg ?? -1) || (known(b)?.n || 0) - (known(a)?.n || 0);
  const votes = n => n ? n + ' vote' + (n > 1 ? 's' : '') : 'Aucun vote';
  const list = () => {
    const l = PARTIES.filter(p => p.price <= F.max && (!F.size || p.size?.[0] === F.size) && (F.style === 'Tous' || p.genre.toLowerCase().includes(F.style.toLowerCase())));
    return F.order === 'prix' ? l.sort((a, b) => a.price - b.price) : F.order === 'votes' ? l.sort(byVote) : l;
  };
  const cur = () => PARTIES.find(p => p.id === id);
  const tag = p => p.id === 144 ? 'Sur place' : [33, 59].includes(p.id) ? 'Attente' : 'Billets';

  function draw() {
    let l = list(); if (!l.length) { F.style = 'Tous'; F.max = 100; F.size = ''; l = list(); }
    let i = l.findIndex(p => p.id === id); if (i < 0) { i = 0; id = l[0].id; }
    const p = l[i];
    main.innerHTML = `
      <div class="film">${p.poster ? `<img class="poster" src="${p.id}.webp" alt="Affiche ${esc(p.name)}">` : `<video playsinline muted autoplay loop poster="reels/${p.id}.jpg" src="reels/${p.id}.mp4" aria-label="${esc(p.club)}"></video>`}</div>
      <header><div class="brand">${ic('logo', 3.5)}MINUIT</div><div class="date">PARIS <span>•</span> 31 DÉC. 2026</div>
        <button class="circle" data-a="filtres" aria-label="Filtres">${ic('filter')}</button>
        <button class="glass" data-a="rang" aria-label="Classement">${ic('cup')}<span>Classement</span></button>
        <button class="lime" data-a="share" aria-label="Partager">${ic('share')}<span>Partager</span></button></header>
      <div class="progress">${l.map(q => `<button data-go="${q.id}" aria-label="${esc(q.name)}" class="${q.id === id ? 'active' : ''}"></button>`).join('')}</div>
      <div class="count">${String(i + 1).padStart(2, '0')} <small>/ ${l.length}</small></div>
      <aside><button class="circle" data-a="prev" aria-label="Soirée précédente">${ic('up')}</button><button class="circle" data-a="next" aria-label="Soirée suivante">${ic('down')}</button></aside>
      <div class="foot"><section aria-live="polite">
        <div class="tag"><span>Dès ${eur(p.price)}</span>${size(p)}${esc(p.theme)}</div>
        <h1 class="${p.name.length > 23 ? 'long' : ''}">${esc(p.name)}</h1>
        <div class="line">${ic('pin')}${esc(p.club)} · ${where(p)} ${ic('clock')}${esc(p.time)}</div>
        <div class="line">${ic('note')}${esc(p.genre)}</div>
        <div class="actions"><a class="lime" href="${esc(p.url)}" target="_blank" rel="noreferrer">${ic('ticket')}${tag(p)}</a>
          <button class="glass listen" data-a="sets">${ic('head')}Écouter</button><button class="glass" data-a="infos">${ic('info')}Infos</button></div>
      </section><div class="rate"></div></div>
      <div class="media"><button data-a="pause" aria-label="Pause">${ic('pause')}</button></div>`;
    rate(); play();
  }
  function rate() {
    const v = S[id], m = v?.mine, box = $('.rate', main);
    box.innerHTML = `<div class="title"><b>Ta note</b><span>${v ? (m != null ? v.avg.toFixed(1).replace('.', ',') + ' / 5 · ' : '') + votes(v.n) : Votes.ready ? 'Aucun vote' : 'Chargement…'}</span></div>
      <div class="stars">${[0, 1, 2, 3, 4, 5].map(n => `<button data-v="${n}" aria-label="${n} sur 5" aria-pressed="${m === n}" ${busy ? 'disabled' : ''}>${n ? ic('star').replace('fill="none"', `fill="${(m ?? 0) >= n ? 'currentColor' : 'none'}"`) : '0'}</button>`).join('')}</div>
      <div class="feedback" aria-live="polite"><span>${msg || (busy ? 'Enregistrement…' : m == null ? 'Vote pour voir la moyenne' : `Ta note · ${m}/5`)}</span>${m != null ? '<button data-v="">Retirer</button>' : ''}</div>`;
  }
  function play() {
    const v = $('video', main); let r = $('.resume', main);
    if (paused && !r) { r = document.createElement('button'); r.className = 'resume circle'; r.dataset.a = 'pause'; r.setAttribute('aria-label', 'Reprendre'); r.innerHTML = ic('play'); main.append(r); }
    if (!paused) r?.remove();
    const b = $('.media button', main); b.innerHTML = ic(paused ? 'play' : 'pause'); b.setAttribute('aria-label', paused ? 'Lire' : 'Pause');
    if (v) { v.muted = true; paused || dlg.open ? v.pause() : v.play().catch(() => {}); }
  }
  const go = n => { id = n; paused = false; msg = ''; draw(); };
  const step = d => { const l = list(), i = l.findIndex(p => p.id === id); if (l.length > 1) go(l[(i + d + l.length) % l.length].id); };

  async function vote(n) {
    if (busy) return; const party = id;
    busy = true; msg = ''; rate();
    try { await Votes.vote(party, n); } catch { msg = 'Vote non enregistré. Réessaie.'; }
    busy = false; S = Votes.scores(); rate();
  }
  async function share() {
    const url = location.href.split(/[?#]/)[0], b = $('[data-a=share]', main);
    try {
      if (navigator.share) return await navigator.share({ title: 'Minuit Paris', text: 'On part où le 31 ? Vote pour tes soirées préférées !', url });
      await navigator.clipboard.writeText(url); b.innerHTML = 'Lien copié'; b.style.width = 'auto'; b.style.padding = '0 14px'; setTimeout(draw, 1800);
    } catch (e) { if (e.name !== 'AbortError') open('Partager', `<p>Copie ce lien :</p><p class="filename">${esc(url)}</p>`); }
  }
  function open(title, html) {
    art.innerHTML = `<div class="title"><h2>${title}</h2><button class="circle" data-a="close" aria-label="Fermer">${ic('x')}</button></div>${html}`;
    if (!dlg.open) dlg.showModal(); art.parentNode.scrollTop = 0; play();
  }
  const rank = () => open('Classement', `<p>Note une soirée pour découvrir sa moyenne et la voir classée. Un vote modifiable par navigateur et par soirée, anonyme.</p>` + [...PARTIES].sort(byVote).map((p, i) => {
    const v = known(p); return `<button class="row" data-go="${p.id}"><b>${v ? i + 1 : '–'}</b><div>${esc(p.name)}<small>${esc(p.club)} · ${votes(S[p.id]?.n || 0)}</small></div><b>${v ? v.avg.toFixed(1).replace('.', ',') + ' ★' : 'À noter'}</b></button>`;
  }).join(''));
  const opt = (v, t, c) => `<option value="${v}" ${String(v) === String(c) ? 'selected' : ''}>${t}</option>`;
  const act = {
    prev: () => step(-1), next: () => step(1), share, rang: rank, close: () => dlg.close(),
    pause: () => { paused = !paused; play(); },
    filtres: () => open('Filtres', `<label>Musique<select data-f="style">${styles.map(s => opt(s, s, F.style)).join('')}</select></label>
      <label>Budget<select data-f="max">${[100, 20, 30, 40].map(n => opt(n, n === 100 ? 'Tous les prix' : n + ' € max', F.max)).join('')}</select></label>
      <label>Taille de la salle<select data-f="size">${opt('', 'Toutes', F.size) + Object.entries(sizes).filter(([k]) => PARTIES.some(p => p.size?.[0] === k)).map(([k, t]) => opt(k, `${k} · ${t} personnes`, F.size)).join('')}</select></label>
      <label>Ordre<select data-f="order">${opt('heavy', 'De la plus heavy à la plus douce', F.order) + opt('prix', 'Prix croissant', F.order) + opt('votes', 'Mieux notées (parmi tes votes)', F.order)}</select></label>
      <button class="lime" data-a="apply"></button>`) || seen(),
    apply: () => { if (!list().length) { F.style = 'Tous'; F.max = 100; F.size = ''; } dlg.close(); go(list()[0].id); },
    sets: () => { const p = cur(), N = { youtube: 'YouTube', shotgun: 'Shotgun', mixcloud: 'Mixcloud', tsugi: 'Tsugi', soundcloud: 'SoundCloud' };
      open('À écouter', `<h3>${esc(p.name)} · ${esc(p.club)}</h3><p>${esc(p.listen)}</p><p class="notice">Sets et titres déjà publiés. La musique du 31 reste au choix des DJ.</p>` + p.mix.map(([t, u, k]) => `<a class="row sound" target="_blank" rel="noreferrer" href="${esc(u)}">${ic('play')}<div>${esc(t)}<small>${N[k]} · Nouvel onglet</small></div></a>`).join('')); },
    infos: () => { const p = cur(); open('Infos', `${p.webp ? `<img src="${p.id}.webp" alt="Affiche ${esc(p.name)}">` : ''}<h3>${esc(p.name)} · ${esc(p.club)}</h3><p>${esc(p.desc)}</p><p>${esc(p.address)} · ${where(p)}<br>${esc(p.time)} · Dès ${eur(p.price)}</p>
      <p>${p.size ? `Salle ${p.size[0]} : environ ${p.size[1]} personnes. ${esc(p.size[2] || '')} Ordre de grandeur, la jauge du soir peut changer.` : 'Taille de la salle inconnue.'}</p>
      <p>Tarif indicatif relevé en décembre 2026. Vérifie les frais, les conditions et les places restantes sur la billetterie.</p><a class="lime" href="${esc(p.url)}" target="_blank" rel="noreferrer">Voir les billets</a>`); }
  };
  const seen = () => { const n = list().length, b = $('[data-a=apply]', art); if (b) b.textContent = n ? `Voir ${n} soirée${n > 1 ? 's' : ''}` : 'Aucun résultat · Tout afficher'; };

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-a],[data-go],[data-v]');
    if (!b) { if (e.target === dlg) dlg.close(); else if (e.target.closest('.film')) act.pause(); return; }
    if (b.dataset.a) act[b.dataset.a](); else if (b.dataset.go) { if (dlg.open) { dlg.close(); F.style = 'Tous'; F.max = 100; F.size = ''; } go(+b.dataset.go); } else vote(b.dataset.v === '' ? null : +b.dataset.v);
  });
  art.addEventListener('change', e => { const k = e.target.dataset.f; if (k) { F[k] = k === 'max' ? +e.target.value : e.target.value; seen(); } });
  dlg.addEventListener('close', play);
  main.addEventListener('touchstart', e => { y0 = e.touches[0].clientY; }, { passive: true });
  main.addEventListener('touchend', e => { const d = y0 - e.changedTouches[0].clientY; if (Math.abs(d) > 42) { e.preventDefault(); step(Math.sign(d)); } }, { passive: false });
  main.addEventListener('wheel', e => { if (Math.abs(e.deltaY) > 12 && Date.now() - wheelAt > 650) { wheelAt = Date.now(); step(Math.sign(e.deltaY)); } }, { passive: true });
  addEventListener('keydown', e => {
    if (dlg.open) return;
    if (['ArrowDown', 'ArrowRight', 'PageDown'].includes(e.key)) step(1);
    else if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(e.key)) step(-1);
    else if (e.key === ' ' && e.target === document.body) { e.preventDefault(); act.pause(); }
  });
  Votes.onChange(() => { S = Votes.scores(); if (!busy) rate(); if (dlg.open && $('h2', art).textContent === 'Classement') { const t = dlg.scrollTop; rank(); dlg.scrollTop = t; } });
  setTimeout(() => { if (!Votes.ready) { msg = 'Classement indisponible pour le moment.'; rate(); } }, 12000);
  setInterval(() => { if (Votes.ready && msg.startsWith('Classement')) { msg = ''; rate(); } }, 3000);
  draw();
})();
