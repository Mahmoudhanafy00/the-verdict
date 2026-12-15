(async function () {
  const form = $('#form'), select = $('#category'), banner = $('#form-error'), btn = $('#submit-btn');
  const fields = ['title', 'category', 'description'];

  function setError(name, msg) {
    $('#' + name + '-err').textContent = msg || '';
    $('#' + name).setAttribute('aria-invalid', msg ? 'true' : 'false');
  }

  try {
    const cats = await api('/api/categories');
    select.innerHTML = '<option value="">' + tx('f.choose') + '</option>' +
      cats.map(c => '<option value="' + c.category_id + '">' + esc(catName(c.name)) + '</option>').join('');
  } catch (err) {
    banner.hidden = false;
    banner.textContent = tx('err.cats', { msg: err.message });
  }

  form.addEventListener('submit', async e => {
    e.preventDefault();
    banner.hidden = true;
    fields.forEach(f => setError(f, ''));

    const title = $('#title').value.trim();
    const description = $('#description').value.trim();
    const category = select.value;
    let valid = true;
    if (title.length < 3 || title.length > 150) { setError('title', tx('err.title')); valid = false; }
    if (!category) { setError('category', tx('err.cat')); valid = false; }
    if (description.length > 1000) { setError('description', tx('err.desc')); valid = false; }
    if (!valid) return;

    btn.disabled = true;
    btn.textContent = tx('f.filing');
    try {
      const t = await api('/api/topics', {
        method: 'POST',
        body: JSON.stringify({ title, description, category_id: Number(category) }),
      });
      location.href = '/topic/' + t.topic_id;
    } catch (err) {
      banner.hidden = false;
      banner.textContent = err.message;
      btn.disabled = false;
      btn.textContent = tx('f.btn');
    }
  });
})();
