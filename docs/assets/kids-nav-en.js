(() => {
  const topics = [
    { slug: 'what-is-esg', label: 'What Is ESG?', color: '#1f8a4c' },
    { slug: 'plastic-triangle', label: 'What Do the Numbers on Plastic Mean?', color: '#25669a' },
    { slug: 'carbon-footprint', label: 'What Is a Carbon Footprint?', color: '#975415' }
  ];
  const main = document.querySelector('main');
  const currentPage = document.body.dataset.page;

  const shell = document.createElement('div');
  shell.className = 'kids-shell';
  const rail = document.createElement('aside');
  rail.className = 'kids-rail';
  rail.setAttribute('aria-label', 'Story map');

  const heading = document.createElement('p');
  heading.className = 'kids-rail-title';
  heading.textContent = 'Explore the stories';

  const trail = document.createElement('nav');
  trail.className = 'kids-trail';
  trail.setAttribute('aria-label', 'Earth Detectives stories');
  for (const { slug, label, color } of topics) {
    const current = currentPage === 'kids-' + slug;
    const stop = document.createElement('a');
    stop.className = 'kids-stop';
    stop.href = slug + '.html';
    if (current) {
      stop.classList.add('current');
      stop.setAttribute('aria-current', 'page');
    }

    const dot = document.createElement('span');
    dot.className = 'dot';
    dot.style.borderColor = color;
    if (current) dot.style.backgroundColor = color;

    const text = document.createElement('span');
    text.className = 't';
    text.textContent = label;
    stop.append(dot, text);
    trail.append(stop);
  }

  rail.append(heading, trail);
  main.before(shell);
  shell.append(rail, main);
})();
