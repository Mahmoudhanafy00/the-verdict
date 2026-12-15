(async function () {
  const root = $('#stats');
  try {
    const s = await api('/api/statistics');
    const tot = s.totals;
    const catRows = s.by_category.map(c =>
      '<li class="catrow"><span class="catrow__name">' + esc(catName(c.category)) + '</span>' +
      '<div class="bar" role="img" aria-label="' + c.overrated_pct + '%"><span class="bar__o" style="width:' + c.overrated_pct + '%"></span><span class="bar__u" style="width:' + c.underrated_pct + '%"></span></div>' +
      '<span class="catrow__n">' + tx('stats.overShort', { p: c.overrated_pct, n: plural(c.total_votes, 'vote') }) + '</span></li>'
    ).join('');

    root.innerHTML =
      '<section class="numbers">' +
      '<div><span class="num">' + tot.total_topics + '</span><span class="num__l">' + tx('stats.cases') + '</span></div>' +
      '<div><span class="num">' + tot.total_votes + '</span><span class="num__l">' + tx('stats.votes') + '</span></div>' +
      '<div><span class="num">' + tot.total_categories + '</span><span class="num__l">' + tx('stats.cats') + '</span></div>' +
      '<div><span class="num num--o">' + tot.overrated_pct + '%</span><span class="num__l">' + tx('stats.pctOver') + '</span></div>' +
      '</section>' +
      '<div class="split"><section class="split__main"><h2 class="eyebrow">' + tx('stats.popular') + '</h2><ol class="rows">' +
      (s.most_popular.length ? s.most_popular.map(topicRow).join('') : stateMessage('empty', tx('stats.noVotes'))) +
      '</ol></section><section class="split__side"><h2 class="eyebrow">' + tx('stats.hung') + ' <span class="muted">' + tx('stats.hungNote') + '</span></h2><ol class="rows rows--compact">' +
      (s.most_divided.length ? s.most_divided.map(topicRow).join('') : stateMessage('empty', tx('stats.notEnough'))) +
      '</ol></section></div>' +
      '<section><h2 class="eyebrow">' + tx('stats.inflated') + '</h2><ul class="cats">' +
      (catRows ? '<li class="catlegend"><span class="o">' + tx('legend.over') + '</span><span class="u">' + tx('legend.under') + '</span></li>' + catRows : '<li class="state state--empty">' + tx('stats.noVotes') + '</li>') +
      '</ul></section>';
    settleScales(root);
  } catch (err) {
    root.innerHTML = '<p class="state state--error" role="alert">' + esc(err.message) + '</p>';
  }
})();
