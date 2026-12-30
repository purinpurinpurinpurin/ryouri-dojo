// 料理段取り道場の計算(献立選び・段取りの時間割・問題づくり・復習の日)。ブラウザでは window.RD、Node では require で使う
(function () {
  const pad = (n) => String(n).padStart(2, '0');
  function dayKey(t) { const d = new Date(t); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function parseDay(k) { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); }
  function addDays(k, n) { const d = parseDay(k); d.setDate(d.getDate() + n); return dayKey(d.getTime()); }
  function diffDays(a, b) { return Math.round((parseDay(a) - parseDay(b)) / 86400000); }

  // 文字列から決まった数を作る(同じ日・同じ食事なら同じ並びになる)
  function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

  const SLOT = { lunch: 0, dinner: 1 };
  const before = (h, date, slot) => h.date < date || (h.date === date && SLOT[h.slot] < SLOT[slot]);

  // 献立選び。条件を満たす組み合わせが無ければ、ゆるい順に条件を外して理由を返す
  function pickMeal(dishes, opt) {
    const { date, slot, history = [], skip = 0 } = opt;
    const by = {}; dishes.forEach(d => { by[d.id] = d; });
    // 品数が多い時は、その日・その食事の候補を先に絞る(全部の組み合わせを調べると遅くなるため)。絞り方は日付で決まるので、同じ日は同じ候補になる
    const some = (type, n) => { const a = dishes.filter(d => d.type === type); return a.length <= n ? a : a.map(d => [hash(date + slot + type + d.id), d]).sort((x, y) => x[0] - y[0]).slice(0, n).map(x => x[1]); };
    const mains = some('main', 28), sides = some('side', 18), soups = some('soup', 12);
    const past = history.filter(h => before(h, date, slot)).sort((a, b) => (a.date + SLOT[a.slot]) < (b.date + SLOT[b.slot]) ? -1 : 1);
    const prev = past[past.length - 1];
    const isHeavy = (h) => h.ids.some(i => by[i] && by[i].type === 'main' && by[i].heavy);
    const prevHeavy = prev ? isHeavy(prev) : false;
    const weekHeavy = past.some(h => diffDays(date, h.date) < 7 && isHeavy(h));
    const sameDay = history.filter(h => h.date === date && h.slot !== slot).map(h => by[h.ids[0]]).filter(Boolean);

    const rules = [
      { name: 'こってりは続けない', ok: (m) => !(m[0].heavy && prevHeavy) },
      { name: 'たんぱく質を1品以上', ok: (m) => m.some(d => d.protein) },
      { name: '野菜120g以上', ok: (m) => m.reduce((a, d) => a + (d.veg || 0), 0) >= 120 },
      { name: '昼と晩で主菜を変える', ok: (m) => !sameDay.some(s => s.id === m[0].id || (s.base && s.base === m[0].base)) },
      { name: 'こってりは7日に1回', ok: (m) => !(m[0].heavy && weekHeavy) },
    ];
    const all = [];
    for (const a of mains) for (const b of sides) for (const c of soups) all.push([a, b, c]);
    if (!all.length) return { ids: [], relaxed: '料理が足りません' };
    const K = new Map(all.map(m => [m, hash(date + slot + m.map(d => d.id).join())])), key = (m) => K.get(m); // 品数が増えても遅くならないよう先に1回だけ計算
    all.sort((x, y) => key(x) - key(y) || (x.map(d => d.id).join() < y.map(d => d.id).join() ? -1 : 1));
    // 後ろの条件から1つずつ外していく
    for (let drop = 0; drop <= rules.length; drop++) {
      const use = rules.slice(0, rules.length - drop);
      const ok = all.filter(m => use.every(r => r.ok(m)));
      if (ok.length) {
        const m = ok[((skip % ok.length) + ok.length) % ok.length];
        const off = rules.slice(rules.length - drop).map(r => r.name);
        return { ids: m.map(d => d.id), relaxed: off.length ? '料理の組み合わせが足りないので「' + off.join('」「') + '」の決まりをゆるめました' : null };
      }
    }
  }

  // 段取りの時間割。3品の終わりをそろえ、コンロ2口・電子レンジ1台・ノンフライヤー1台を超えて使わないようにずらす
  // 手順の dev: 'fire'(コンロ)・'renji'(電子レンジ)・'fryer'(ノンフライヤー)・null(何も使わない)。古い書き方の fire:true は 'fire'
  const CAP = { fire: 2, renji: 1, fryer: 1 };
  const devOf = (s) => (s.dev !== undefined ? s.dev : (s.fire ? 'fire' : null));
  function buildSchedule(meal) {
    const last = (d) => d.steps.reduce((a, s) => Math.max(a, s.at + s.dur), 0);
    const order = meal.slice().sort((a, b) => b.minutes - a.minutes);
    const base = order[0].minutes;
    const fireOver = (offs) => {
      const iv = {};
      order.forEach((d, i) => d.steps.forEach(s => { const v = devOf(s); if (v) (iv[v] = iv[v] || []).push([offs[i] + s.at, offs[i] + s.at + s.dur]); }));
      for (const v in iv) for (const [s] of iv[v]) if (iv[v].filter(([a, b]) => a <= s && s < b).length > (CAP[v] || 1)) return true;
      return false;
    };
    // 火が3つ重ならない置き方の中から「待たせて冷める分」と「のびる時間」が一番少ない物を選ぶ。
    // 主菜は冷めると困るので重く数え、火を使わない料理は待たせても困らないので数えない
    const coolW = (d) => (d.type === 'main' ? 3 : d.steps.some(s => devOf(s)) ? 1 : 0);
    let best = null;
    for (let T = base; T <= base + 30; T++) {
      const o0 = T - order[0].minutes;
      const m1 = T - order[1].minutes, m2 = T - order[2].minutes;
      for (let a = m1; a >= 0; a--) for (let b = m2; b >= 0; b--) {
        const offs = [o0, a, b];
        const cost = 2 * (T - base) + order.reduce((c, d, i) => c + coolW(d) * (T - offs[i] - last(d)), 0);
        if ((!best || cost < best.cost) && !fireOver(offs)) best = { T, offs, cost };
      }
    }
    let warn = null;
    if (!best) { best = { T: base, offs: order.map(d => base - d.minutes) }; warn = 'コンロやレンジ・ノンフライヤーの順番待ちが出る所があります。どれか1つは少し待たせましょう'; }
    const rows = [];
    order.forEach((d, i) => d.steps.forEach(s => rows.push({ at: best.offs[i] + s.at, dur: s.dur, dev: devOf(s), fire: devOf(s) === 'fire', text: s.text, why: s.why, kata: s.kata, dish: d.id, name: d.name })));
    rows.sort((x, y) => x.at - y.at || (!!x.dev === !!y.dev ? 0 : x.dev ? 1 : -1));
    const total = Math.max(best.T, ...order.map((d, i) => best.offs[i] + last(d)));
    return { total: best.T >= total ? best.T : total, rows, warn };
  }

  function ratioText(r) { return r.parts.map(p => p[0] + p[1]).join(':'); }

  function shuffle(a, rand) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function four(correct, pool, rand) {
    const others = shuffle([...new Set(pool.filter(x => x !== correct))], rand).slice(0, 3);
    if (others.length < 3) return null;
    const choices = shuffle([correct, ...others], rand);
    return { choices, answer: choices.indexOf(correct) };
  }

  // 自動の問題: ratio=割合 / order=最初にやること / cut=切り方の名前
  function makeQuestion(kind, ctx) {
    const { dishes, ratios, lessons, rand = Math.random } = ctx;
    const pick = (a) => a[Math.floor(rand() * a.length)];
    for (let tries = 0; tries < 30; tries++) {
      if (kind === 'ratio') {
        const r = pick(ratios), c = four(ratioText(r), ratios.map(ratioText), rand);
        if (c) return Object.assign({ q: '「' + r.name + '」の割合は？', explain: r.name + 'は ' + ratioText(r) + '。' + (r.note || '') }, c);
      } else if (kind === 'order') {
        const ds = dishes.filter(d => d.steps.length >= 3);
        if (!ds.length) return null;
        const d = pick(ds), steps = d.steps.slice().sort((a, b) => a.at - b.at), first = steps[0];
        if (steps[1] && steps[1].at === first.at) continue;
        const c = four(first.text, steps.slice(1).map(s => s.text).concat(dishes.flatMap(x => x.steps.map(s => s.text))), rand);
        if (c) return Object.assign({ q: '「' + d.name + '」で最初にやることは？', explain: '最初は「' + first.text + '」。' + first.why }, c);
      } else if (kind === 'cut') {
        const cuts = lessons.flatMap(l => (l.b || []).filter(b => b[0] === 'cut'));
        const k = pick(cuts), c = four(k[2], cuts.map(x => x[2]), rand);
        if (c) return Object.assign({ q: '「' + k[3] + '」…これはどの切り方？', explain: k[2] + ':' + k[3] }, c);
      }
    }
    return null;
  }

  const GAPS = [1, 3, 7, 14, 30, 60];
  function nextReview(level, today) { const lv = Math.min(level, GAPS.length - 1); return { level: Math.min(level + 1, GAPS.length - 1), due: addDays(today, GAPS[lv]) }; }

  // 自作調味料: 「大さじ2」「小さじ1と1/2」「200ml」「1カップ」を ml にする(量れない物は null)
  function num(t) {
    t = String(t).trim(); let m;
    if ((m = t.match(/^(\d+(?:\.\d+)?)と(\d+)\/(\d+)$/))) return +m[1] + m[2] / m[3];
    if ((m = t.match(/^(\d+)\/(\d+)$/))) return m[1] / m[2];
    if ((m = t.match(/^\d+(?:\.\d+)?$/))) return +t;
    return null;
  }
  function toMl(a) {
    a = String(a || '').replace(/\s/g, ''); let m, n;
    if ((m = a.match(/^大さじ(.+)$/)) && (n = num(m[1])) != null) return n * 15;
    if ((m = a.match(/^小さじ(.+)$/)) && (n = num(m[1])) != null) return n * 5;
    if ((m = a.match(/^(.+)ml$/i)) && (n = num(m[1])) != null) return n;
    if ((m = a.match(/^(.+)カップ$/) || a.match(/^カップ(.+)$/)) && (n = num(m[1])) != null) return n * 200;
    return null;
  }
  // 量れる材料が2つ以上ある時だけ「醤油2:みりん2:砂糖1」の形にする
  // 割合の数字を小さい整数にそろえる
  function ints(ms) {
    const mn = Math.min(...ms.map(x => x[1])), r = ms.map(x => x[1] / mn);
    for (let k = 1; k <= 6; k++) { const v = r.map(x => x * k); if (v.every(x => Math.abs(x - Math.round(x)) < 0.02) && Math.max(...v) <= 40) return v.map(Math.round); }
    const v = r.map(x => Math.round(x * 10) / 10); v.approx = true; return v;
  }
  // 全部で数字が6以下ならそのまま。大きくなる時は、少しだけの材料(大さじ1未満で一番多い物の1/3未満)を外すと小さくなる場合だけ外す
  function sauceMain(items) {
    const ms = (items || []).map(([n, a]) => [n, toMl(a)]).filter(x => x[1] != null && x[1] > 0);
    if (ms.length < 2) return ms;
    const all = ints(ms); if (Math.max(...all) <= 6) return ms;
    const mx = Math.max(...ms.map(x => x[1])), big = ms.filter(x => x[1] >= 15 || x[1] >= mx / 3);
    return big.length >= 2 && big.length < ms.length && Math.max(...ints(big)) < Math.max(...all) ? big : ms;
  }
  // 割合に入らなかった材料(少しだけの物・量れない物)
  function sauceSmall(items) { const keep = new Set(sauceMain(items).map(x => x[0])); return (items || []).filter(([n]) => !keep.has(n)); }
  function sauceRatio(items) {
    const ms = sauceMain(items);
    if (ms.length < 2) return null;
    const out = ints(ms);
    return (out.approx ? '約 ' : '') + ms.map((x, i) => x[0] + out[i]).join(':');
  }

  const RD = { dayKey, addDays, diffDays, pickMeal, buildSchedule, ratioText, makeQuestion, nextReview, toMl, sauceRatio, sauceSmall };
  if (typeof module !== 'undefined' && module.exports) module.exports = RD; else window.RD = RD;
})();
