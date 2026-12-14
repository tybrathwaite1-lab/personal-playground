/* Memory: the visitor's own walks through the sky and their Shoebox, kept in this browser only, under a
   namespace no other part of Playground reads or writes. Preview simulations live in memory and never
   touch what is stored. */
{
const KEY = 'pp-preview-living:v1';
const blank = () => ({ v: 1, first: null, last: null, days: [], seen: {}, walked: {}, box: [] });
let real = blank(), sim = null, stored = false;
try { const s = localStorage.getItem(KEY); if (s) { const p = JSON.parse(s); if (p && p.v === 1) real = Object.assign(blank(), p); } stored = true; } catch (e) { stored = false; }
const listeners = new Set();
function save(){ if (sim) return; try { localStorage.setItem(KEY, JSON.stringify(real)); stored = true; } catch (e) { stored = false; } }
function emit(){ listeners.forEach(f => { try { f(); } catch (e) { console.error(e); } }); }
const st = () => sim || real;

/* The visitor's date: today, unless the preview tools move it. Dates are compared as YYYY-MM-DD. */
let dateOverride = null;
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const today = () => dateOverride || iso(new Date());

function touchDay(){ const s = st(), d = today(); if (!s.first) s.first = d; s.last = d; if (!s.days.includes(d)) s.days.push(d); }

window.MEM = {
 today, iso,
 setDate(d){ dateOverride = d; emit(); },
 dateOverridden: () => !!dateOverride,
 persistent: () => stored,
 simulating: () => sim && sim.name,
 seen: id => !!st().seen[id],
 seenCount: () => Object.keys(st().seen).length,
 walked: (a, b) => !!st().walked[[a, b].sort().join('>')],
 walkedCount: () => Object.keys(st().walked).length,
 visit(id){ const s = st(); touchDay(); s.seen[id] = (s.seen[id] || 0) + 1; save(); emit(); },
 walk(a, b){ const s = st(), k = [a, b].sort().join('>'); touchDay(); if (!s.walked[k]) s.walked[k] = today(); s.seen[a] = s.seen[a] || 1; s.seen[b] = (s.seen[b] || 0) + 1; save(); emit(); },
 box: () => st().box.slice(),
 inBox: id => st().box.some(b => b.id === id),
 keep(item){ const s = st(); if (s.box.some(b => b.id === item.id)) return false; s.box.unshift({ ...item, at: today() }); save(); emit(); return true; },
 drop(id){ const s = st(); s.box = s.box.filter(b => b.id !== id); save(); emit(); },
 days: () => st().days.length,
 since: () => st().first,
 on(f){ listeners.add(f); return () => listeners.delete(f); },
 /* Preview only: replace what the page reads with a made-up history. Nothing here is written to storage. */
 simulate(name, make){ if (!name) { sim = null; emit(); return; } sim = Object.assign(blank(), make()); sim.name = name; emit(); },
 forgetReal(){ real = blank(); try { localStorage.removeItem(KEY); } catch (e) {} if (!sim) emit(); },
 realSummary: () => ({ seen: Object.keys(real.seen).length, walked: Object.keys(real.walked).length, kept: real.box.length, days: real.days.length }),
 KEY,
};
}
