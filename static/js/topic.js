(function () {
  const id = document.body.dataset.topicId;
  const root = $('#topic');

  function ballot(type, tag, sub, t) {
    const chosen = t.my_vote === type;
    return '<button type="button" class="ballot__btn ballot__btn--' + (type === 'Overrated' ? 'over' : 'under') + (chosen ? ' is-chosen' : '') + '" data-vote="' + type + '" aria-pressed="' + chosen + '"' + (t.my_vote ? ' disabled' : '') + '>' +
      '<span class="ballot__tag">' + tag + '</span><span class="ballot__sub">' + (chosen ? tx('ballot.yours') : sub) + '</span></button>';
  }

  function render(t, message) {
    const note = message || (t.my_vote ? tx('msg.voted', { v: tx(t.my_vote === 'Overrated' ? 'verdict.over' : 'verdict.under') }) : tx('msg.default'));
    document.title = t.title + ' — The Verdict';
    root.innerHTML =
      '<a class="back" href="/explore">' + tx('topic.back') + '</a>' +
      '<p class="docket">' + tx('topic.docket', { no: caseNo(t.topic_id), cat: esc(catName(t.category)), ago: timeAgo(t.created_at) }) + '</p>' +
      '<h1 class="topic__title" dir="auto">' + esc(t.title) + '</h1>' +
      (t.description ? '<p class="topic__desc" dir="auto">' + esc(t.description) + '</p>' : '') +
      '<section class="court" aria-labelledby="rh"><h2 class="eyebrow" id="rh">' + tx('topic.scale') + '</h2>' +
      '<div class="court__grid">' +
      '<div class="court__side court__side--o"><span class="court__pct">' + t.overrated_pct + '%</span><span class="court__lab">' + tx('verdict.over') + '</span><span class="court__n">' + plural(t.overrated_votes, 'vote') + '</span></div>' +
      '<div class="court__center">' + scaleSvg(t) + stamp(t, false) + '</div>' +
      '<div class="court__side court__side--u"><span class="court__pct">' + t.underrated_pct + '%</span><span class="court__lab">' + tx('verdict.under') + '</span><span class="court__n">' + plural(t.underrated_votes, 'vote') + '</span></div>' +
      '</div>' + (t.total_votes ? '<div class="bar" aria-hidden="true"><span class="bar__o" style="width:' + t.overrated_pct + '%"></span><span class="bar__u" style="width:' + t.underrated_pct + '%"></span></div>' : '') +
      '<p class="court__total">' + tx('topic.total', { n: plural(t.total_votes, 'vote') }) + '</p></section>' +
      '<section aria-labelledby="vh"><h2 class="eyebrow" id="vh">' + tx('topic.castHead') + '</h2>' +
      '<div class="ballot">' +
      ballot('Overrated', tx('verdict.over'), tx('ballot.overSub'), t) +
      ballot('Underrated', tx('verdict.under'), tx('ballot.underSub'), t) +
      '</div><p class="vote-msg" role="status" aria-live="polite">' + esc(note) + '</p></section>';
    settleScales(root);
  }

  async function load(message) {
    try {
      render(await api('/api/topics/' + id + '?voter_token=' + encodeURIComponent(getVoterToken())), message);
    } catch (err) {
      root.innerHTML = '<p class="state state--error" role="alert">' + esc(err.message) + '</p><p><a href="/explore">' + tx('topic.back') + '</a></p>';
    }
  }

  root.addEventListener('click', async e => {
    const btn = e.target.closest('[data-vote]');
    if (!btn || btn.disabled) return;
    root.querySelectorAll('[data-vote]').forEach(b => { b.disabled = true; });
    try {
      const t = await api('/api/topics/' + id + '/vote', {
        method: 'POST',
        body: JSON.stringify({ voter_token: getVoterToken(), vote_type: btn.dataset.vote }),
      });
      render(t, tx('msg.recorded'));
    } catch (err) {
      // The database is the source of truth: reload the real state, then show the message.
      await load(err.message);
    }
  });

  load();
})();
