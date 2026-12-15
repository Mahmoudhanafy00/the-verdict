// Shared helpers: API calls and the visual pieces (scale, badge).
const $ = (sel, root = document) => root.querySelector(sel);

function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

async function api(path, options = {}) {
  let res;
  try {
    res = await fetch(path, { headers: { 'Content-Type': 'application/json' }, ...options });
  } catch (e) {
    throw Object.assign(new Error(tx('net')), { status: 0 });
  }
  let body = null;
  try { body = await res.json(); } catch (e) { /* not JSON */ }
  if (!res.ok || !body || !body.ok) {
    throw Object.assign(new Error(body && body.error ? serverMsg(body.error) : tx('generic')), { status: res.status });
  }
  return body.data;
}

function timeAgo(iso) {
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  if (s < 60) return tx('time.now');
  if (s < 3600) return tx('time.min', { n: Math.floor(s / 60) });
  if (s < 86400) return tx('time.h', { n: Math.floor(s / 3600) });
  if (s < 86400 * 30) return tx('time.d', { n: Math.floor(s / 86400) });
  return new Date(iso).toLocaleDateString(LANG === 'ar' ? 'ar-EG-u-nu-latn' : undefined);
}

function caseNo(id) { return String(id).padStart(4, '0'); }

// The ruling: who is ahead? (within 6 points = hung jury)
function verdictOf(t_) {
  if (!t_.total_votes) return { key: 'none', label: tx('verdict.none'), pct: '' };
  const d = t_.overrated_pct - t_.underrated_pct;
  if (Math.abs(d) <= 6) return { key: 'hung', label: tx('verdict.hung'), pct: '' };
  return d > 0 ? { key: 'over', label: tx('verdict.over'), pct: t_.overrated_pct } : { key: 'under', label: tx('verdict.under'), pct: t_.underrated_pct };
}

function stamp(t, withPct = true) {
  const v = verdictOf(t);
  return '<span class="stamp stamp--' + v.key + '">' + v.label + (withPct && v.pct !== '' ? ' ' + v.pct + '%' : '') + '</span>';
}

// The signature element: a balance scale with hanging pans. The heavier side sinks,
// the pans stay level. Left (pink) = Overrated, right (blue) = Underrated.
// Call settleScales() after inserting it so the CSS transition plays.
const MAX_TILT = 14; // degrees at 100% vs 0%

function scaleSvg(t) {
  const has = t.total_votes > 0;
  const angle = has ? -((t.overrated_pct - t.underrated_pct) / 100) * MAX_TILT : 0;
  const ro = has && t.overrated_pct > 0 ? 10 + t.overrated_pct * 0.22 : 0;
  const ru = has && t.underrated_pct > 0 ? 10 + t.underrated_pct * 0.22 : 0;
  const label = has ? tx('scale.aria', { o: t.overrated_pct, u: t.underrated_pct }) : tx('scale.none');
  const pan = (cls, hx, weightCls, r) =>
    '<g class="scale__pan scale__pan--' + cls + '">' +
    '<line class="scale__string" x1="' + hx + '" y1="80" x2="' + (hx - 32) + '" y2="150"/>' +
    '<line class="scale__string" x1="' + hx + '" y1="80" x2="' + (hx + 32) + '" y2="150"/>' +
    (r ? '<circle class="' + weightCls + '" cx="' + hx + '" cy="' + (153 - r).toFixed(1) + '" r="' + r.toFixed(1) + '"/>' : '') +
    '<path class="scale__bowl" d="M' + (hx - 36) + ' 150 H' + (hx + 36) + ' C' + (hx + 36) + ' 176 ' + (hx + 18) + ' 184 ' + hx + ' 184 C' + (hx - 18) + ' 184 ' + (hx - 36) + ' 176 ' + (hx - 36) + ' 150 Z"/></g>';
  return '<svg class="scale' + (has ? '' : ' scale--empty') + '" viewBox="0 0 400 250" role="img" aria-label="' + label + '">' +
    '<rect class="scale__foot" x="136" y="232" width="128" height="12" rx="6"/>' +
    '<rect class="scale__post" x="193" y="84" width="14" height="152" rx="4"/>' +
    '<g class="scale__beam" data-angle="' + angle.toFixed(1) + '">' +
    '<rect class="scale__bar" x="34" y="75" width="332" height="10" rx="5"/>' +
    pan('o', 40, 'scale__wo', ro) + pan('u', 360, 'scale__wu', ru) +
    '</g><circle class="scale__pivot" cx="200" cy="80" r="11"/></svg>';
}

function tiltScale(svg, angle) {
  const beam = svg.querySelector('.scale__beam');
  beam.style.transform = 'rotate(' + angle + 'deg)';
  svg.querySelectorAll('.scale__pan').forEach(p => { p.style.transform = 'rotate(' + (-angle) + 'deg)'; });
}

// Starts every beam level, then tips it to its real angle so the transition plays.
function settleScales(root = document) {
  requestAnimationFrame(() => requestAnimationFrame(() => {
    root.querySelectorAll('.scale').forEach(svg => tiltScale(svg, svg.querySelector('.scale__beam').dataset.angle));
  }));
}

function topicRow(t) {
  return '<li class="row"><a class="row__link" href="/topic/' + t.topic_id + '">' +
    '<span class="row__main"><span class="row__no">' + tx('no', { no: caseNo(t.topic_id) }) + '</span><span class="row__cat">' + esc(catName(t.category)) + '</span>' +
    '<span class="row__title" dir="auto">' + esc(t.title) + '</span>' +
    '<span class="row__meta">' + plural(t.total_votes, 'vote') + ' &middot; ' + timeAgo(t.created_at) + '</span></span>' +
    '<span class="row__verdict">' + scaleSvg(t) + stamp(t) + '</span></a></li>';
}

function stateMessage(kind, message) {
  return '<li class="state state--' + kind + '"' + (kind === 'error' ? ' role="alert"' : '') + '>' + esc(message) + '</li>';
}

// Scrolling wire at the top of every page with the most-voted verdicts.
async function loadTicker() {
  const track = document.getElementById('ticker');
  if (!track) return;
  let items = [];
  try {
    const list = await api('/api/topics?sort=popular&limit=10');
    items = list.filter(t => t.total_votes).map(t => {
      const v = verdictOf(t);
      return '<span class="tick">' + esc(t.title) + ' <b dir="auto" class="tick--' + v.key + '">' + v.label + (v.pct !== '' ? ' ' + v.pct + '%' : '') + '</b></span>';
    });
  } catch (e) { /* the ticker is decoration, ignore errors */ }
  if (!items.length) return;
  let row = items.join('');
  if (items.length < 6) row = row.repeat(Math.ceil(6 / items.length));
  track.innerHTML = row + row; // twice, so the loop is seamless
}
loadTicker();
