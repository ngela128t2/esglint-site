(() => {
  const buttons = [...document.querySelectorAll('[data-category]')];
  const stories = [...document.querySelectorAll('.story')];
  const search = document.querySelector('#search');
  const allowed = buttons.map(button => button.dataset.category);
  let category = new URLSearchParams(location.search).get('category') || 'all';
  if (!allowed.includes(category)) category = 'all';
  function render() {
    const query = search.value.trim().toLocaleLowerCase();
    let count = 0;
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.category === category)));
    stories.forEach(story => {
      story.hidden = !((category === 'all' || story.dataset.topic === category) && story.textContent.toLocaleLowerCase().includes(query));
      if (!story.hidden) count++;
    });
    document.querySelector('#count').textContent = document.documentElement.lang === 'en' ? `${count} ${count === 1 ? 'article' : 'articles'}` : `분석 ${count}편`;
    document.querySelector('#empty').hidden = count > 0;
  }
  buttons.forEach(button => button.addEventListener('click', () => {
    category = button.dataset.category;
    const url = new URL(location.href);
    if (category === 'all') url.searchParams.delete('category'); else url.searchParams.set('category', category);
    history.replaceState(null, '', url);
    render();
  }));
  search.addEventListener('input', render);
  render();
})();
