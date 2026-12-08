/* Page de matière commune (Algo, Maths) : réponses, correction, cours, sujet blanc. Moteur : core.js.
   Chaque matière donne window.DATA = H => ({ id, dur, kicker, title, lede, CH, SK, GEN, FICHES, PLAN, ANN }). */
(function () {
'use strict';
const escH = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
/* ---------- types de réponses ---------- */
const H = {
  esc: escH,
  Ch: (lab, opts, ans) => ({ type: 'choice', lab, opts: opts.map(([v, t]) => ({ v, t })), ans }),
  Nn: (lab, val) => ({ type: 'num', lab, val }),
  Li: (lab, val) => ({ type: 'list', lab, val }),          // suite de nombres, ordre compris
  Ve: (lab, val) => ({ type: 'vec', lab, val }),           // vecteur à un multiple près
  Tx: (lab, val) => ({ type: 'text', lab, val: String(val) }),
  Co: (lab, sol) => ({ type: 'code', lab, sol }),          // à écrire, auto-évalué
  Pt: (it, pts, sk) => Object.assign(it, { pts, sk }),
  Sf: (lab, sol, pts, sk) => ({ type: 'self', lab, sol, pts, sk }),
  java: c => `<pre class="code">${escH(c)}</pre>`,
  M: m => `\\begin{pmatrix}${m.map(r => r.join('&')).join('\\\\')}\\end{pmatrix}`,
  V: v => `(${v.join(',\\ ')})`
};
function num(s) {
  s = String(s).trim().replace(/[−–]/g, '-').replace(/,/g, '.').replace(/\s+/g, '');
  const m = /^([-+]?(?:\d+\.?\d*|\.\d+))(?:\/([-+]?\d+\.?\d*))?$/.exec(s);
  return m ? +m[1] / (m[2] ? +m[2] : 1) : NaN;
}
// liste : éléments séparés par « ; » ou des espaces, ou par des virgules (sans « ; » ni espace)
function nums(s) {
  s = String(s).trim().replace(/^[([{]|[)\]}]$/g, '').trim();
  const parts = /;/.test(s) ? s.split(';') : /,\s/.test(s) || (!/\s/.test(s)) ? s.split(',') : s.split(/\s+/);
  return parts.map(x => x.trim()).filter(Boolean).map(num);
}
const near = (a, b) => Math.abs(a - b) <= Math.max(0.005 * Math.abs(b), 1e-6);
const norm = s => String(s).replace(/\s+/g, '').toLowerCase();
function check(it, raw) {
  raw = raw == null ? '' : String(raw);
  if (!raw.trim()) return { st: 'empty' };
  const ok = b => ({ st: b ? 'ok' : 'bad' });
  if (it.type === 'choice') return ok(raw === it.ans);
  if (it.type === 'code') return ok(raw === 'ok');
  if (it.type === 'text') return ok(norm(raw) === norm(it.val));
  if (it.type === 'num') { const v = num(raw); return isNaN(v) ? { st: 'err', msg: 'écris un nombre ou une fraction (ex : -3/4)' } : ok(near(v, it.val)); }
  const v = nums(raw);
  if (v.some(isNaN)) return { st: 'err', msg: 'écris des nombres séparés par « ; »' };
  if (v.length !== it.val.length) return { st: 'bad', msg: `${it.val.length} valeurs attendues` };
  if (it.type === 'list') return ok(v.every((x, i) => near(x, it.val[i])));
  const k = it.val.findIndex(x => x !== 0), c = v[k] / it.val[k];
  return ok(!!c && isFinite(c) && v.every((x, i) => near(x, c * it.val[i])));
}
window.PageCheck = { H, check };
if (typeof document === 'undefined') return;

const D = window.DATA(H);
let CUR = null, EXAM = null, VIEW = 'home';
const E = SiteCore({ id: D.id, DUR: D.dur, get ANN() { return D.ANN; }, LEARN: {}, lesson: { itemHTML: (a, b, c) => itemHTML(a, b, c), check, valOf: (r, id) => valOf(r, id), fbHTML: r => fbHTML(r) },
  typeset: el => mathIn(el), get CH() { return D.CH; }, get SK() { return D.SK; }, get GEN() { return D.GEN; },
  get CUR() { return CUR; }, set CUR(v) { CUR = v; }, get EXAM() { return EXAM; }, set EXAM(v) { EXAM = v; }, get VIEW() { return VIEW; }, set VIEW(v) { VIEW = v; },
  views: { home: () => vHome(), cours: () => vCours(), exos: () => vExos(), blanc: () => vBlanc() },
  renderEx: () => renderEx(), renderExam: () => renderExam(), submitExam: a => submitExam(a),
  examItems: () => [].concat(...examExos().map(x => [].concat(...x.parts.map(q => q.items)))), check, valOf: (r, id) => valOf(r, id), fbHTML: r => fbHTML(r) });
const { $, $$, app, esc, ls, toast, rng, G, newSeed, PILL, PK, HK, EK, skById, pst, skS, isVal, build,
  startEx, saveCur, finish, setTab, renderPathTop, renderMap, nextPath, startTick, stopTick, tally, examRecord, examPlan, annCard, annExos, annRender, annSubmit, weakButton, hideCorr, copyTag } = E;
function mathIn(el) { if (el && window.renderMathInElement) renderMathInElement(el, { delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }], throwOnError: false }); }
const fbHTML = r => PILL[r.st] + (r.msg ? ' <span>' + esc(r.msg) + '</span>' : '');
function itemHTML(it, id, val) {
  const radios = list => list.map(o => `<label class="ch"><input type="radio" name="${id}" value="${esc(o.v)}"${val === o.v ? ' checked' : ''}><span>${o.t}</span></label>`).join('');
  if (it.type === 'choice') return `<div class="it full" data-id="${id}"><span class="it-lab w">${it.lab}</span><div class="it-in">${radios(it.opts)}</div><div class="fb"></div></div>`;
  if (it.type === 'code') return `<div class="it full" data-id="${id}"><span class="it-lab w">${it.lab}</span><textarea class="area" spellcheck="false" placeholder="Écris ta réponse ici, puis compare avec la solution"></textarea><details><summary>Voir la solution</summary>${H.java(it.sol)}</details><div class="it-in"><span class="fine">Honnêtement :</span>${radios([{ v: 'ok', t: 'J\'avais juste' }, { v: 'non', t: 'Pas encore' }])}</div><div class="fb"></div></div>`;
  const hint = it.type === 'list' ? 'ex : 3 ; -1 ; 1/2' : it.type === 'vec' ? 'composantes, ex : 1 ; -2 ; 0' : it.type === 'text' ? 'ta réponse' : 'valeur';
  return `<div class="it full" data-id="${id}"><span class="it-lab w">${it.lab}</span><div class="it-in"><input type="text" data-id="${id}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${hint}" value="${esc(val || '')}"></div><div class="fb"></div></div>`;
}
const valOf = (root, id) => { const r = $(`input[name="${id}"]:checked`, root); if (r) return r.value; const t = $(`input[type=text][data-id="${id}"]`, root); return t ? t.value : ''; };
const block = (p, ans) => `<div class="q">${p.q}</div><div class="items">${p.items.map(it => itemHTML(it, it.id, ans[it.id] || '')).join('')}</div>`;
function renderEx() {
  const host = $('#exHost'); if (!host || !CUR) return;
  const k = CUR.k;
  host.innerHTML = (CUR.mode === 'path' ? `<div class="strip"><span class="fine">${esc(D.CH[k.ch])}</span><b>${esc(k.name)}</b><span class="fine">niveau ${CUR.d + 1}/3</span><span style="flex:1"></span><button type="button" class="btn btn-ghost" data-fiche="${k.ch}">Fiche du cours</button></div>` : '')
    + `<article class="card ex"><h2>${esc(CUR.ex.title)}</h2>${block(CUR.ex, CUR.ans)}<div class="actions"><button type="button" class="btn btn-primary" data-act="check">Vérifier</button></div><details class="corr"><summary>Correction</summary><div class="expl">${CUR.ex.corr}</div></details></article>`;
  mathIn(host);
  CUR.ex.items.forEach(it => { if (it.id in CUR.first) { const fb = $(`.it[data-id="${it.id}"] .fb`, host); if (fb) fb.innerHTML = fbHTML(check(it, valOf(host, it.id))); } });
  E.decorateEx(host);
}
function checkCur() {
  if (!CUR || CUR.done) return;
  const host = $('#exHost');
  CUR.ex.items.forEach(it => {
    const r = check(it, valOf(host, it.id)), fb = $(`.it[data-id="${it.id}"] .fb`, host);
    if (fb) fb.innerHTML = fbHTML(r);
    if (r.st !== 'empty' && r.st !== 'err' && !(it.id in CUR.first)) CUR.first[it.id] = r.st === 'ok' && !CUR.peek ? E.credit() : 0;
  });
  saveCur();
  if (CUR.ex.items.every(it => it.id in CUR.first)) finish(CUR.ex.items.reduce((a, it) => a + CUR.first[it.id], 0) / CUR.ex.items.length);
}
const mins = D.dur / 60;
function vHome() {
  const P = pst(), done = D.SK.filter(k => isVal(skS(P, k.id))).length, cc = SiteSubjects.cc(D.id);
  app.innerHTML = `<div><p class="eyebrow">${D.kicker}</p><h1>${D.title}</h1><p class="lede">${D.lede}</p></div>
    ${cc ? `<section class="card"><b>Contrôle : ${new Date(cc).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}</b></section>` : ''}
    <div class="grid2"><section class="card"><h2>Le parcours</h2><p class="sub">${done}/${D.SK.length} compétences validées.</p><div class="row" style="margin-top:14px"><button type="button" class="btn btn-primary" data-tab="path">${P.n ? 'Continuer' : 'Commencer'}</button></div></section>
    <section class="card"><h2>Sujet blanc</h2><p class="sub">${mins} minutes, noté sur 20.</p><div class="row" style="margin-top:14px"><button type="button" class="btn" data-tab="blanc">Faire un sujet</button></div></section></div>`;
}
let FREE = { id: D.SK[0].id, d: 0 };
function vExos() {
  app.innerHTML = `<div><p class="eyebrow">Entraînement libre</p><h1>Exercices par type</h1></div><section class="card"><div class="seg">${D.SK.map(k => `<button type="button" data-ft="${k.id}" aria-pressed="${k.id === FREE.id}">${esc(k.name)}</button>`).join('')}</div>
    <div class="row" style="margin-top:12px"><div class="seg">${[0, 1, 2].map(d => `<button type="button" data-fd="${d}" aria-pressed="${d === FREE.d}">Niveau ${d + 1}</button>`).join('')}</div><span class="sp"></span><button type="button" class="btn btn-primary" data-act="again">Nouvel exercice</button></div></section><div id="exHost" style="display:grid;gap:16px"></div>`;
  startEx(skById(FREE.id), { d: FREE.d, mode: 'free' });
}
function vCours(open) {
  app.innerHTML = `<div><p class="eyebrow">${D.kicker}</p><h1>Le cours utile</h1></div>` + D.FICHES.map(([t, b], i) => `<details class="fiche" id="fiche${i}"${open === i ? ' open' : ''}><summary>${esc(t)}</summary><div class="body">${b}</div></details>`).join('');
  mathIn(app);
  if (open != null) { const f = $('#fiche' + open); if (f) setTimeout(() => f.scrollIntoView(), 60); }
}
function examExos() {
  if (EXAM && EXAM.ann) return annExos(EXAM.ann);
  const g = G(rng(EXAM.seed));
  return examPlan(D.PLAN).map(([title, parts, pts]) => ({ title, pts, parts: parts.map(([id, d]) => build(id, d, Math.floor(g.r() * 4294967296))) }));
}
function vBlanc() {
  const S = ls.get(EK, null);
  if (S && !S.closed && !EXAM) { EXAM = S; EXAM.running = !S.done; }
  if (EXAM) return renderExam();
  const Hs = ls.get(HK, []);
  app.innerHTML = `<div><p class="eyebrow">Conditions réelles</p><h1>Sujet blanc</h1><p class="lede">${mins} minutes, noté sur 20.</p></div>
    <section class="card"><div class="row"><button type="button" class="btn btn-primary btn-lg" data-act="exam">Commencer un sujet généré</button>${weakButton()}</div></section>${annCard()}
    <section class="card"><h2>Mes notes</h2>${Hs.length ? `<table class="hist"><tr><th>Date</th><th>Note</th></tr>${Hs.slice().reverse().map(r => `<tr><td>${new Date(r.ts).toLocaleDateString('fr-FR')}${copyTag(r)}</td><td><b>${r.note.toFixed(1)}/20</b></td></tr>`).join('')}</table>` : '<p class="sub">Aucune copie pour l\'instant.</p>'}</section>`;
  mathIn(app);
}
function renderExam() {
  if (EXAM.ann) return annRender();
  const exs = examExos();
  app.innerHTML = `<div><p class="eyebrow">Sujet blanc</p><h1>${D.title}</h1></div>` + exs.map(x => `<section class="card"><h2>${esc(x.title)} <span class="fine">(${+x.pts.toFixed(1)} pts)</span></h2>${x.parts.map(p => `<div class="ex" style="margin-top:14px"><h3>${esc(p.title)}</h3>${block(p, EXAM.ans)}${EXAM.done ? `<details class="corr" open><summary>Correction</summary><div class="expl">${p.corr}</div></details>` : ''}</div>`).join('')}</section>`).join('')
    + (EXAM.done ? `<section class="card"><div class="row"><span class="score">${EXAM.note.toFixed(1)}</span><span class="sub">/ 20</span><span class="sp"></span><button type="button" class="btn btn-primary" data-act="examNew">Nouveau sujet</button></div></section>` : '<section class="card"><div class="row" style="justify-content:center"><button type="button" class="btn btn-primary btn-lg" data-act="submit">Rendre la copie</button></div></section>');
  mathIn(app);
  if (EXAM.done && EXAM.fb) Object.entries(EXAM.fb).forEach(([id, h]) => { const fb = $(`.it[data-id="${id}"] .fb`, app); if (fb) fb.innerHTML = h; });
  if (EXAM.done) hideCorr();
  startTick();
}
const saveExam = () => { const { exs, ...rest } = EXAM; ls.set(EK, rest); };
function submitExam(auto) {
  if (EXAM && EXAM.ann) return annSubmit(auto);
  if (!EXAM || EXAM.done || (!auto && !confirm('Rendre la copie ?'))) return;
  stopTick();
  let note = 0, total = 0; const fb = {};
  for (const x of examExos()) {
    const its = [].concat(...x.parts.map(p => p.items)); let got = 0;
    for (const it of its) { const r = check(it, EXAM.ans[it.id] || ''); fb[it.id] = fbHTML(r); got += tally(it, r.st === 'ok' ? 1 : 0); }
    note += x.pts * got / its.length; total += x.pts;
  }
  note = 20 * note / total;
  EXAM.done = true; EXAM.running = false; EXAM.note = note; EXAM.fb = fb;
  const Hs = ls.get(HK, []); Hs.push({ id: String(EXAM.seed), ts: Date.now(), note, dur: Math.min(D.dur, Math.round((Date.now() - EXAM.t0) / 1000)), ...examRecord() }); ls.set(HK, Hs);
  EXAM.closed = true; saveExam(); renderExam(); window.scrollTo(0, 0);
}
document.addEventListener('click', e => {
  const tb = e.target.closest('[data-tab]'); if (tb) return setTab(tb.dataset.tab);
  const fi = e.target.closest('[data-fiche]'); if (fi) { setTab('cours'); return vCours(+fi.dataset.fiche); }
  const go = e.target.closest('[data-go]'); if (go) { startEx(skById(go.dataset.go), { user: true }); renderPathTop(); renderMap(); $('#exHost').scrollIntoView(); return; }
  const ft = e.target.closest('[data-ft]'); if (ft) { FREE.id = ft.dataset.ft; return vExos(); }
  const fd = e.target.closest('[data-fd]'); if (fd) { FREE.d = +fd.dataset.fd; return vExos(); }
  const a = e.target.closest('[data-act]'); if (!a) return;
  const act = a.dataset.act;
  if (act === 'check') checkCur();
  else if (act === 'next') nextPath();
  else if (act === 'skip') { const P = pst(); P.cur = null; P.curT = Date.now(); ls.set(PK, P); CUR = null; nextPath({ fresh: true, user: true }); }
  else if (act === 'again') startEx(skById(FREE.id), { d: FREE.d, mode: 'free' });
  else if (act === 'exam') { EXAM = { seed: newSeed(), t0: Date.now(), ans: {}, running: true, done: false }; saveExam(); renderExam(); }
  else if (act === 'submit') submitExam(false);
  else if (act === 'examNew') { EXAM = null; $('#clock').hidden = true; vBlanc(); }
});
document.addEventListener('input', e => {
  const t = e.target; if (!t.matches('input')) return;
  const id = t.dataset.id || t.name; if (!id) return;
  if (EXAM && !EXAM.done && VIEW === 'blanc') { EXAM.ans[id] = t.value; saveExam(); }
  else if (CUR && !CUR.done && VIEW !== 'blanc') { CUR.ans[id] = t.value; saveCur(); }
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('#exHost input[type=text]')) { e.preventDefault(); checkCur(); } });
E.start();
})();
