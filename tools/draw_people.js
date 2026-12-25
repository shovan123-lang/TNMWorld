// Who's who for the Draw Index inputs (draw_gates.js, draw_extra.js). Cards name people in many ways ("Misawa",
// "Ultimate Warrior", "Power & Glory", "Great Muta"), so every match goes through the Talent File engine, which
// already knows surnames, team members and SAME_PERSON. A name the engine can't place is kept as written.
const fs = require('fs'), vm = require('vm'), path = require('path');
const ROOT = path.join(__dirname, '..');
const NAMES = JSON.parse(fs.readFileSync(path.join(__dirname, 'draw_names.json'), 'utf8'));
const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

function load() {
  const ctx = {P: {}, E: [], ARTICLES: {}, CONTRACTS: {}, FINANCE: {}, SITES: {}, BANNER_SVG: {}, console}; vm.createContext(ctx);
  for (const f of fs.readdirSync(path.join(ROOT, 'data'))) if (f.endsWith('.js'))
    vm.runInContext(fs.readFileSync(path.join(ROOT, 'data', f), 'utf8').replace(/^const (\w+)\s*=/mg, 'globalThis.$1 ='), ctx);
  vm.runInContext(fs.readFileSync(path.join(__dirname, 'talent_engine.js'), 'utf8'), ctx);
  const W = ctx.WORLD_DATE, P = ctx.P;
  const past = e => e.ran ? true : (P[e.p] && P[e.p].asOf ? e.d <= P[e.p].asOf : e.d < W);
  const extra = ctx.TalentEngine.extras(P, ctx.CONTRACTS, (ctx.TALENT_EXTRA || []).concat(NAMES._card_only || []), Object.keys(P));
  const same = ctx.SAME_PERSON || {};
  const files = ctx.TalentEngine.build(P, (ctx.HIST || []).concat(ctx.E), {past, world: W, teams: ctx.TEAMS || {}, extra, same, sameIn: ctx.SAME_IN || {}});
  const alias = new Map();
  for (const [a, b] of Object.entries(NAMES['*'])) alias.set(norm(a), b);
  const mainOf = new Map(Object.entries(same).map(([a, b]) => [norm(a), b]));
  const canon = n => {const x = alias.get(norm(n)) || n; return mainOf.get(norm(x)) || x;};
  const inMatch = new Map();   // match row -> names the engine placed in it
  for (const f of files.values()) for (const r of f.run) {if (!inMatch.has(r.m)) inMatch.set(r.m, []); inMatch.get(r.m).push(f.name);}
  return {ctx, files, past, canon, inMatch, norm, W, P};
}
module.exports = {load, norm, ROOT};
