/* Votes partagés, sans compte ni serveur à gérer.
   Chaque navigateur crée une clé anonyme et signe ses notes. Elles sont publiées sur plusieurs
   relais publics Nostr : une nouvelle note remplace l'ancienne, et aucun nom n'est envoyé. */
const Votes = (() => {
  const LOCAL = ['localhost', '127.0.0.1'].includes(location.hostname);
  const NS = 'minuit-paris-31-12-2026' + (LOCAL ? '-test' : ''), KIND = 30078;
  const RELAYS = ['wss://relay.damus.io', 'wss://nos.lol', 'wss://relay.primal.net', 'wss://nostr.mom'];
  const { generateSecretKey, getPublicKey, finalizeEvent, verifyEvent } = NostrTools;
  const hex = b => [...b].map(x => x.toString(16).padStart(2, '0')).join('');
  const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
  let sk = store.get('minuit-key');
  if (!/^[0-9a-f]{64}$/.test(sk || '')) { sk = hex(generateSecretKey()); store.set('minuit-key', sk); }
  const key = Uint8Array.from(sk.match(/../g), h => parseInt(h, 16)), me = getPublicKey(key);
  const ids = new Set(PARTIES.map(p => String(p.id)));
  const best = new Map(); // votant + soirée -> dernière note signée
  const socks = new Map(), waits = new Map();
  let changed = () => {}, answered = false;

  function take(ev) {
    if (ev?.kind !== KIND || !Array.isArray(ev.tags)) return;
    const d = ev.tags.find(t => t[0] === 'd')?.[1] || '';
    if (!d.startsWith(NS + ':')) return;
    const party = d.slice(NS.length + 1), k = ev.pubkey + party, old = best.get(k);
    if (!ids.has(party) || !/^[0-5]?$/.test(ev.content) || ev.created_at > Date.now() / 1000 + 600) return;
    if (old && (old.ev.created_at > ev.created_at || (old.ev.created_at === ev.created_at && old.ev.id <= ev.id))) return;
    if (!verifyEvent(ev)) return;
    best.set(k, { party, ev }); soon();
  }
  let timer; const soon = () => { clearTimeout(timer); timer = setTimeout(() => changed(), 60); };

  function connect(url) {
    const w = socks.get(url);
    if (w && w.readyState < 2) return;
    let ws; try { ws = new WebSocket(url); } catch { return; }
    socks.set(url, ws);
    ws.onopen = () => ws.send(JSON.stringify(['REQ', 'votes', { kinds: [KIND], '#t': [NS], limit: 3000 }]));
    ws.onmessage = m => {
      let a; try { a = JSON.parse(m.data); } catch { return; }
      if (a[0] === 'EVENT') take(a[2]);
      if (a[0] === 'EOSE') {
        answered = true; soon();
        // Renvoie nos propres notes : un relais qui les aurait perdues les retrouve.
        for (const { ev } of best.values()) if (ev.pubkey === me) ws.send(JSON.stringify(['EVENT', ev]));
      }
      if (a[0] === 'OK' && a[2]) waits.get(a[1])?.();
    };
  }
  const all = () => RELAYS.forEach(connect);
  all(); setInterval(() => document.hidden || all(), 15000);
  document.addEventListener('visibilitychange', () => document.hidden || all());

  function scores() {
    const o = {};
    for (const { party, ev } of best.values()) {
      if (ev.content === '') continue;
      const s = +ev.content, x = o[party] ||= { sum: 0, n: 0 };
      x.sum += s; x.n++; if (ev.pubkey === me) x.mine = s;
    }
    for (const x of Object.values(o)) x.avg = x.sum / x.n;
    return o;
  }
  function vote(party, score) {
    const old = best.get(me + party)?.ev;
    const ev = finalizeEvent({
      kind: KIND, created_at: Math.max(Math.floor(Date.now() / 1000), (old?.created_at || 0) + 1),
      tags: [['d', NS + ':' + party], ['t', NS]], content: score == null ? '' : String(score)
    }, key);
    return new Promise((ok, ko) => {
      const end = setTimeout(() => { waits.delete(ev.id); clearInterval(again); ko(Error('aucun relais')); }, 9000);
      const send = () => { all(); for (const w of socks.values()) if (w.readyState === 1) w.send(JSON.stringify(['EVENT', ev])); };
      const again = setInterval(send, 2500);
      waits.set(ev.id, () => { clearTimeout(end); clearInterval(again); waits.delete(ev.id); take(ev); ok(); });
      send();
    });
  }
  return { scores, vote, onChange: f => { changed = f; }, get ready() { return answered; }, relays: () => RELAYS.map(u => [u, socks.get(u)?.readyState]) };
})();
