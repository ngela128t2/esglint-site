/* 로컬 초안용 머리말·꼬리말. 실제 사이트에서는 테마가 이 자리를 맡는다.
 * 페이지는 <body data-root="../" data-page="calc-bill"> 처럼 루트 경로와 자기 이름을 적는다.
 * 3개 언어: 한국어(기본) / 영어(en/) / 중국어 간체(zh/). lang은 <html lang="..">로 판별. */
(function () {
  'use strict';
  var root = document.body.getAttribute('data-root') || '';
  var page = document.body.getAttribute('data-page') || '';
  var lang = (document.documentElement.lang || 'ko').toLowerCase();
  lang = lang.indexOf('zh') === 0 ? 'zh' : (lang.indexOf('en') === 0 ? 'en' : 'ko');
  var en = lang === 'en', zh = lang === 'zh';

  var NAMES = {
    ko: {home:'홈', management:'경영', disclosure:'공시', economy:'경제', trends:'세계 동향', about:'매체 소개', kids:'어린이'},
    en: {home:'Home', management:'Business', disclosure:'Disclosure', economy:'Economy', trends:'Global ESG', about:'About', kids:'Kids'},
    zh: {home:'首页', management:'经营', disclosure:'信息披露', economy:'经济', trends:'全球动态', about:'关于', kids:'少儿'}
  };
  var BRAND = {
    ko: 'ESGlint<span class="brand-ko">공시 너머</span>',
    en: 'ESGlint',
    zh: 'ESGlint<span class="brand-ko">披露之外</span>'
  };
  var TAGLINE = {ko:'ESG로 읽는 기업과 경제', en:'Business & economy through an ESG lens', zh:'从ESG看企业与经济'};
  var DRAFTBAR = {ko:'ESGlint · 공시 너머 — ESG 경영·공시·경제 저널', en:'ESGlint · Independent ESG journal', zh:'ESGlint · 披露之外 — ESG经营·信息披露·经济杂志'};
  var NAVLABEL = {ko:'주 메뉴', en:'Main navigation', zh:'主菜单'};
  var names = NAMES[lang];

  var links = [
    ['home', 'index.html'],
    ['management', 'posts/index.html?category=management'],
    ['disclosure', 'posts/index.html?category=disclosure'],
    ['economy', 'posts/index.html?category=economy'],
    ['trends', 'trends.html'],
    ['about', 'pages/about.html'],
    ['kids', 'kids/index.html']
  ];
  var topics = {'follow-the-capital':'management','emissions-and-output':'disclosure','supply-chain-data-cost':'economy'};
  var selected = page === 'posts' ? new URLSearchParams(location.search).get('category') : (topics[page] || page);
  var nav = links.map(function (l) {
    return '<a href="' + root + l[1] + '"' + (l[0] === selected ? ' aria-current="page"' : '') + '>' + names[l[0]] + '</a>';
  }).join('');

  var head = document.createElement('div');
  head.innerHTML =
    '<div class="draft-bar"><div class="wrap">' + DRAFTBAR[lang] + '</div></div>' +
    '<header class="site"><div class="wrap"><a class="brand" href="' + root + 'index.html">' + BRAND[lang] + '<small style="font-size:14px;letter-spacing:.02em;margin-top:4px">' + TAGLINE[lang] + '</small></a>' +
    '<nav class="main" aria-label="' + NAVLABEL[lang] + '">' + nav + '</nav></div></header>';
  document.body.insertBefore(head, document.body.firstChild);

  var FOOT = {
    ko: '<div><p class="footer-brand">ESGlint</p><p class="footer-tag">공시 너머 · ESG로 읽는 기업과 경제</p><p>공시에서 기업의 선택을, 선택에서 경제의 변화를 읽습니다.</p><p class="footer-copyright">© 2026 ESGlint. All rights reserved.</p></div>' +
        '<p><a href="' + root + 'pages/about.html">소개</a> · <a href="' + root + 'pages/guide.html">이용안내</a> · <a href="' + root + 'pages/privacy.html">개인정보처리방침</a> · <a href="' + root + 'pages/contact.html">문의</a></p>',
    en: '<div><p class="footer-brand">ESGlint</p><p class="footer-tag">Business &amp; economy through an ESG lens</p><p>Read corporate choices in disclosures. Understand the economic change behind them.</p><p class="footer-copyright">© 2026 ESGlint. All rights reserved.</p></div>' +
        '<p><a href="' + root + 'pages/about.html">About</a> · <a href="' + root + 'pages/guide.html">Reader guide</a> · <a href="' + root + 'pages/privacy.html">Privacy</a> · <a href="' + root + 'pages/contact.html">Contact</a></p>',
    zh: '<div><p class="footer-brand">ESGlint</p><p class="footer-tag">披露之外 · 从ESG看企业与经济</p><p>从信息披露中读取企业的选择，从选择中读懂经济的变化。</p><p class="footer-copyright">© 2026 ESGlint. 保留所有权利。</p></div>' +
        '<p><a href="' + root + 'pages/about.html">关于</a> · <a href="' + root + 'pages/guide.html">使用指南</a> · <a href="' + root + 'pages/privacy.html">隐私政策</a> · <a href="' + root + 'pages/contact.html">联系</a></p>'
  };
  var foot = document.createElement('footer');
  foot.className = 'site';
  foot.innerHTML = '<div class="wrap">' + FOOT[lang] + '</div>';
  document.body.appendChild(foot);

  var CREDITS = {ko:'사진 출처', en:'Photo credits', zh:'图片来源'};
  foot.querySelectorAll('p').forEach(function(p){
    if (p.textContent === '공시에서 기업의 선택을, 선택에서 경제의 변화를 읽습니다.' || p.textContent === 'Read corporate choices in disclosures. Understand the economic change behind them.') p.remove();
  });
  var credits = document.createElement('a');
  credits.href = root + 'pages/photo-credits.html';
  credits.textContent = CREDITS[lang];
  var footerLinks = foot.querySelector('.wrap > p');
  footerLinks.appendChild(document.createTextNode(' · '));
  footerLinks.appendChild(credits);

  // 언어 전환: 현재 언어를 뺀 나머지 두 언어로 링크 + hreflang 주입
  var routes = {home:'index.html', posts:'posts/index.html', trends:'trends.html', about:'pages/about.html', guide:'pages/guide.html', privacy:'pages/privacy.html', contact:'pages/contact.html', 'photo-credits':'pages/photo-credits.html'};
  ['follow-the-capital','emissions-and-output','supply-chain-data-cost'].forEach(function (slug) { routes[slug] = 'posts/' + slug + '.html'; });
  var route = (routes[page] || routes.home) + location.search + location.hash;
  var siteRoot = root + (lang === 'ko' ? '' : '../');
  var hrefFor = {ko: siteRoot + route, en: siteRoot + 'en/' + route, zh: siteRoot + 'zh/' + route};
  var LABEL = {ko:'한국어', en:'English', zh:'中文'};
  var ARIA = {ko:'한국어로 읽기', en:'Read in English', zh:'用中文阅读'};
  var navEl = head.querySelector('nav');
  var availableLanguages = (document.body.getAttribute('data-available-languages') || 'ko,en,zh').split(',');
  ['ko', 'en', 'zh'].forEach(function (code) {
    if (code === lang || availableLanguages.indexOf(code) === -1) return;
    var a = document.createElement('a');
    a.href = hrefFor[code]; a.hreflang = code; a.lang = code;
    a.className = 'language-switch'; a.textContent = LABEL[code];
    a.setAttribute('aria-label', ARIA[code]);
    navEl.appendChild(a);
    if (!document.head.querySelector('link[rel="alternate"][hreflang="' + code + '"]')) {
      var alt = document.createElement('link');
      alt.rel = 'alternate'; alt.hreflang = code; alt.href = hrefFor[code];
      document.head.appendChild(alt);
    }
  });

  if (!document.querySelector('link[href$="international.css"]')) {
    var international = document.createElement('link');
    international.rel = 'stylesheet'; international.href = new URL('international.css', document.currentScript.src).href;
    document.head.appendChild(international);
  }
  if (!document.querySelector('link[href$="editorial.css"]')) {
    var css = document.createElement('link');
    css.rel = 'stylesheet'; css.href = new URL('editorial.css', document.currentScript.src).href;
    document.head.appendChild(css);
  }
  var premium = document.createElement('link');
  premium.rel = 'stylesheet'; premium.href = new URL('premium.css', document.currentScript.src).href;
  document.head.appendChild(premium);
  var journal = document.createElement('link');
  journal.rel = 'stylesheet'; journal.href = new URL('journal.css', document.currentScript.src).href;
  document.head.appendChild(journal);
  var articleStyle = document.querySelector('link[href$="article.css"]');
  if (articleStyle) document.head.appendChild(articleStyle);
  var dense = document.createElement('link');
  dense.rel = 'stylesheet'; dense.href = new URL('dense.css', document.currentScript.src).href;
  document.head.appendChild(dense);
  var newsroom = document.querySelector('link[data-newsroom]') || document.createElement('link');
  newsroom.rel = 'stylesheet'; newsroom.href = new URL('newsroom.css?v=3', document.currentScript.src).href;
  newsroom.setAttribute('data-newsroom',''); document.head.appendChild(newsroom);

  var MORE = {ko:'관련 기사', en:'Related articles', zh:'延伸阅读'};
  var TOCSUM = {ko:'이 글의 목차', en:'In this article', zh:'本文目录'};
  var TWARIA = {ko:'비교표. 좌우로 스크롤해 전체 내용을 확인하세요.', en:'Comparison table. Scroll horizontally to view all columns.', zh:'对照表。左右滑动查看全部内容。'};
  var TWHINT = {ko:'표를 좌우로 밀어 전체 내용을 확인하세요.', en:'Scroll horizontally to view the full table.', zh:'左右滑动查看完整表格。'};

  var rail = document.querySelector('.article-toc');
  var related = document.querySelector('.article-body .related');
  if (rail && related) {
    var railRelated = document.createElement('section');
    railRelated.className = 'rail-related';
    var railTitle = document.createElement('h2'); railTitle.textContent = MORE[lang];
    railRelated.appendChild(railTitle);
    related.querySelectorAll('a').forEach(function (link) { railRelated.appendChild(link.cloneNode(true)); });
    rail.appendChild(railRelated);
  }
  if (rail) {
    var mobileToc = document.createElement('details');
    mobileToc.className = 'mobile-toc';
    var tocSummary = document.createElement('summary');
    tocSummary.textContent = TOCSUM[lang];
    mobileToc.appendChild(tocSummary);
    Array.from(rail.children).filter(function (node) { return node.tagName === 'A'; }).forEach(function (link) { mobileToc.appendChild(link.cloneNode(true)); });
    rail.parentNode.insertBefore(mobileToc, rail);
  }
  document.querySelectorAll('.article-body .tw').forEach(function (table) {
    table.setAttribute('role','region'); table.setAttribute('tabindex','0');
    table.setAttribute('aria-label', TWARIA[lang]);
    var hint = document.createElement('p'); hint.className = 'table-scroll-hint';
    hint.textContent = TWHINT[lang];
    table.parentNode.insertBefore(hint, table);
  });
  var publication = document.querySelector('link[data-publication]') || document.createElement('link');
  publication.rel = 'stylesheet'; publication.href = new URL('publication.css?v=1', document.currentScript.src).href;
  publication.setAttribute('data-publication',''); document.head.appendChild(publication);
  var analytics = document.createElement('script');
  analytics.src = new URL('analytics.js?v=2', document.currentScript.src).href;
  analytics.defer = true;
  document.body.appendChild(analytics);
})();
