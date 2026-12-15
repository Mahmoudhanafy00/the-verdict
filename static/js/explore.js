(async function () {
  const list = $('#list'), pills = $('#pills'), count = $('#count');
  const searchEl = $('#search'), sortEl = $('#sort');
  const params = new URLSearchParams(location.search);
  const state = { category: params.get('category') || '', sort: params.get('sort') || 'newest', q: params.get('q') || '' };
  let categories = [];

  searchEl.value = state.q;
  sortEl.value = state.sort === 'popular' ? 'popular' : 'newest';

  function renderPills() {
    const all = [{ category_id: '', name: tx('explore.all'), label: true }].concat(categories);
    pills.innerHTML = all.map(c =>
      '<button type="button" class="pill" data-cat="' + c.category_id + '" aria-pressed="' + (String(c.category_id) === state.category) + '">' + esc(c.label ? c.name : catName(c.name)) + '</button>'
    ).join('');
  }

  async function load() {
    list.innerHTML = stateMessage('loading', tx('loading'));
    count.textContent = '';
    const qs = new URLSearchParams({ sort: state.sort });
    if (state.category) qs.set('category', state.category);
    if (state.q) qs.set('q', state.q);
    history.replaceState(null, '', '?' + qs.toString());
    try {
      const topics = await api('/api/topics?' + qs.toString());
      if (!topics.length) {
        list.innerHTML = stateMessage('empty', tx('explore.none'));
        return;
      }
      count.textContent = plural(topics.length, 'topic');
      list.innerHTML = topics.map(topicRow).join(''); settleScales(list);
    } catch (err) {
      list.innerHTML = stateMessage('error', err.message);
    }
  }

  pills.addEventListener('click', e => {
    const b = e.target.closest('[data-cat]');
    if (!b) return;
    state.category = b.dataset.cat;
    renderPills();
    load();
  });
  sortEl.addEventListener('change', () => { state.sort = sortEl.value; load(); });
  let timer;
  searchEl.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(() => { state.q = searchEl.value.trim(); load(); }, 300);
  });

  try { categories = await api('/api/categories'); } catch (e) { /* topics still load */ }
  renderPills();
  load();
})();
