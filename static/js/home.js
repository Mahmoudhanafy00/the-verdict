(async function () {
  const featured = $('#featured'), recent = $('#recent'), popular = $('#popular'), heroBox = $('#hero-scale');

  // Hero: a decorative scale that keeps rocking between sides.
  if (heroBox) {
    heroBox.innerHTML = scaleSvg({ total_votes: 100, overrated_pct: 50, underrated_pct: 50 });
    const svg = heroBox.querySelector('svg');
    const tilts = [-11, 7, -5, 12, -9, 4];
    let i = 0;
    const swing = () => tiltScale(svg, tilts[i++ % tilts.length]);
    requestAnimationFrame(() => requestAnimationFrame(swing));
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(swing, 2600);
  }

  try {
    const [trending, newest] = await Promise.all([
      api('/api/trending'),
      api('/api/topics?sort=newest&limit=6'),
    ]);

    if (!newest.length) {
      featured.innerHTML = '<p class="state">' + tx('home.empty') + '</p>';
      recent.innerHTML = stateMessage('empty', tx('home.nothing'));
      popular.innerHTML = stateMessage('empty', tx('home.nothing'));
      return;
    }

    const t = trending[0] || newest[0];
    featured.innerHTML =
      '<div class="case"><span class="case__tab">' + tx('case.tab', { no: caseNo(t.topic_id) }) + '</span><div class="case__body"><div class="case__text">' +
      '<p class="kicker">' + esc(catName(t.category)) + ' &middot; ' + plural(t.total_votes, 'vote') + '</p>' +
      '<h2 class="case__title" dir="auto"><a href="/topic/' + t.topic_id + '">' + esc(t.title) + '</a></h2>' +
      (t.description ? '<p class="case__desc" dir="auto">' + esc(t.description) + '</p>' : '') +
      '<a class="btn btn--ink" href="/topic/' + t.topic_id + '">' + tx('case.cta') + '</a></div>' +
      '<div class="case__scale">' + scaleSvg(t) + stamp(t) + '</div></div></div>';

    recent.innerHTML = newest.map(topicRow).join('');
    popular.innerHTML = trending.length ? trending.map(topicRow).join('') : stateMessage('empty', tx('home.beFirst'));
    settleScales(featured); settleScales(recent); settleScales(popular);
  } catch (err) {
    featured.innerHTML = '<p class="state state--error" role="alert">' + esc(err.message) + '</p>';
    recent.innerHTML = stateMessage('error', err.message);
    popular.innerHTML = stateMessage('error', err.message);
  }
})();
