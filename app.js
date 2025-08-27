(function () {
  const input = document.getElementById('searchInput');
  const container = document.getElementById('results');
  let data = [];

  function normalize(s) {
    return (s || '').toString().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');
  }

  function render(matches) {
    container.innerHTML = '';
    if (!matches.length) {
      container.innerHTML = '<p class="empty">Nenhum resultado. Tente outro termo (ex.: parte do nome ou código).</p>';
      return;
    }
    for (const row of matches) {
      const meds = [row.incomp_1, row.incomp_2, row.incomp_3, row.incomp_4, row.incomp_5].filter(Boolean);
      const badges = meds.length ? meds.map(m => `<span class="badge" title="Incompatibilidade/duplicidade">${m}</span>`).join('') : '<span class="empty">Sem pares cadastrados</span>';
      const html = `
        <article class="card">
          <h3>${row.medicamento}</h3>
          <p><strong>Código:</strong> ${row.codigo || '-'}</p>
          <p><strong>Alerta:</strong> ${badges}</p>
        </article>
      `;
      container.insertAdjacentHTML('beforeend', html);
    }
  }

  function onSearch() {
    const q = normalize(input.value);
    if (!q) { render([]); return; }
    const matches = data.filter(row => {
      return normalize(row.medicamento).includes(q) || normalize(row.codigo).includes(q);
    });
    render(matches);
  }

  function init(dataset) {
    data = dataset;
    input.addEventListener('input', onSearch);
    input.addEventListener('change', onSearch);
  }

  // Load CSV
  Papa.parse('data/incompatibilidades.csv', {
    download: true,
    header: true,
    skipEmptyLines: true,
    complete: function (results) {
      init(results.data);
    },
    error: function () {
      container.innerHTML = '<p class="empty">Erro ao carregar a base de dados.</p>';
    }
  });
})();