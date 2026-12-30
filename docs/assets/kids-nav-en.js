(() => {
  const topics = [
    { slug: 'what-is-esg', label: 'What Is ESG?', color: '#1f8a4c' },
    { slug: 'plastic-triangle', label: 'What Do the Numbers on Plastic Mean?', color: '#25669a' },
    { slug: 'carbon-footprint', label: 'What Is a Carbon Footprint?', color: '#975415' },
    { slug: 'where-electricity-comes-from', label: 'Where Does Electricity Come From?', color: '#25669a' },
    { slug: 'why-earth-is-warming', label: 'Why Is Earth Getting Warmer?', color: '#a34334' },
    { slug: 'food-waste-and-earth', label: 'What Happens to Food We Throw Away?', color: '#975415' },
    { slug: 'where-water-goes', label: 'Where Does Water Go After It Drains?', color: '#287ba1' },
    { slug: 'is-it-really-green', label: 'Is It Really Good for the Planet?', color: '#1f8a4c' },
    { slug: 'why-many-living-things', label: 'Why Do We Need So Many Kinds of Life?', color: '#1f8a4c' },
    { slug: 'why-forests-matter', label: 'Why Do Forests Matter?', color: '#2f8f54' },
    { slug: 'can-trees-cancel-carbon', label: 'Can Planting Trees Cancel Out Our Emissions?', color: '#397346' },
    { slug: 'make-clothes-last-longer', label: 'How Can We Make Clothes Last Longer?', color: '#975415' },
    { slug: 'climate-promise-needs-plan', label: 'Why Does a Climate Promise Need a Plan?', color: '#765095' },
    { slug: 'fair-starting-line-for-waste', label: 'How Can We Tell If Our Class Made Less Waste?', color: '#25669a' },
    { slug: 'what-counts-in-waste-goal', label: 'What Counts Toward a Waste Goal?', color: '#397346' },
    { slug: 'check-our-cup-goal', label: 'Are We On Track to Use Fewer Cups?', color: '#287ba1' },
    { slug: 'plan-check-or-result-check', label: 'Are We Checking the Plan or the Results?', color: '#765095' },
    { slug: 'paper-per-worksheet', label: 'Why Did We Use More Paper After Printing on Both Sides?', color: '#526a89' },
    { slug: 'measured-or-estimated-water', label: 'Did We Measure the Water or Estimate It?', color: '#25669a' },
    { slug: 'correct-our-waste-record', label: 'What If We Wrote Down the Wrong Number?', color: '#35765b' },
    { slug: 'check-our-lunch-notes', label: 'Could a Friend Check Your Lunch Waste Notes?', color: '#397346' },
    { slug: 'share-our-bike-goal', label: 'What Do We Say When We Miss Our Bike-to-School Goal?', color: '#397346' }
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

  // On narrow screens the trail scrolls sideways, so start at the open story.
  const here = trail.querySelector('.current');
  if (here && trail.scrollWidth > trail.clientWidth) {
    trail.scrollLeft = here.offsetLeft - (trail.clientWidth - here.offsetWidth) / 2;
  }
})();
