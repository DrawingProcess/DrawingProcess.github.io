(() => {
  const form = document.getElementById('catalog-controls');
  const queryInput = document.getElementById('catalog-search');
  const categoryInput = document.getElementById('catalog-category');
  const awardInput = document.getElementById('catalog-award');
  const status = document.getElementById('catalog-status');
  const rows = Array.from(document.querySelectorAll('[data-product-row]'), row => ({
    element: row,
    text: row.textContent.toLocaleLowerCase(),
    categories: row.dataset.categories.split('|'),
    award: row.dataset.award
  }));
  const groups = Array.from(document.querySelectorAll('[data-product-group]'));

  function filterProducts() {
    const query = queryInput.value.trim().toLocaleLowerCase();
    const category = categoryInput.value;
    const award = awardInput.value;
    let count = 0;

    for (const row of rows) {
      const matches = row.text.includes(query)
        && (!category || row.categories.includes(category))
        && (!award || row.award === award);
      row.element.hidden = !matches;
      count += Number(matches);
    }

    for (const group of groups) {
      const visible = group.querySelectorAll('[data-product-row]:not([hidden])').length;
      group.hidden = visible === 0;
      group.querySelector('.group-count').textContent = '(' + visible + ')';
    }

    status.textContent = count + '개 제품 표시 / 전체 ' + rows.length + '개';
  }

  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('input', filterProducts);
  form.addEventListener('change', filterProducts);
  form.addEventListener('reset', () => {
    queryInput.value = '';
    categoryInput.value = '';
    awardInput.value = '';
    filterProducts();
  });
  form.hidden = false;
  filterProducts();
})();
