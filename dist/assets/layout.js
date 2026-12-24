/* 로컬 초안용 머리말·꼬리말. 실제 사이트에서는 테마가 이 자리를 맡는다.
 * 페이지는 <body data-root="../" data-page="calc-bill"> 처럼 루트 경로와 자기 이름을 적는다. */
(function () {
  'use strict';
  var root = document.body.getAttribute('data-root') || '';
  var page = document.body.getAttribute('data-page') || '';
  var en = document.documentElement.lang === 'en';
  var names = en ? {home:'Home', management:'Business', disclosure:'Disclosure', economy:'Economy', trends:'Global ESG', about:'About'} : {home:'홈', management:'경영', disclosure:'공시', economy:'경제', trends:'세계 동향', about:'매체 소개'};
  var brand = en ? 'ESGlint' : 'ESGlint<span class="brand-ko">공시 너머</span>';
  var links = [
    ['home', 'index.html', '홈'],
    ['management', 'posts/index.html?category=management', '경영'],
    ['disclosure', 'posts/index.html?category=disclosure', '공시'],
    ['economy', 'posts/index.html?category=economy', '경제'],
    ['trends', 'trends.html', '세계 동향'],
    ['about', 'pages/about.html', '매체 소개']
  ];
  var nav = links.map(function (l) {
    var topics = {'follow-the-capital':'management','emissions-and-output':'disclosure','supply-chain-data-cost':'economy'};
    var selected = page === 'posts' ? new URLSearchParams(location.search).get('category') : (topics[page] || page);
    return '<a href="' + root + l[1] + '"' + (l[0] === selected ? ' aria-current="page"' : '') + '>' + names[l[0]] + '</a>';
  }).join('');
  var head = document.createElement('div');
  head.innerHTML =
    '<div class="draft-bar"><div class="wrap">' + (en ? 'ESGlint · Independent ESG journal' : 'ESGlint · 공시 너머 — ESG 경영·공시·경제 저널') + '</div></div>' +
    '<header class="site"><div class="wrap"><a class="brand" href="' + root + 'index.html">' + brand + '<small style="font-size:14px;letter-spacing:.02em;margin-top:4px">' + (en ? 'Business & economy through an ESG lens' : 'ESG로 읽는 기업과 경제') + '</small></a>' +
    '<nav class="main" aria-label="' + (en ? 'Main navigation' : '주 메뉴') + '">' + nav + '</nav></div></header>';
  document.body.insertBefore(head, document.body.firstChild);
  var foot = document.createElement('footer');
  foot.className = 'site';
  foot.innerHTML = '<div class="wrap">' +
    '<div><p class="footer-brand">ESGlint</p><p class="footer-tag">공시 너머 · ESG로 읽는 기업과 경제</p><p>공시에서 기업의 선택을, 선택에서 경제의 변화를 읽습니다.</p><p class="footer-copyright">© 2026 ESGlint. All rights reserved.</p></div>' +
    '<p>' +
    '<a href="' + root + 'pages/about.html">소개</a> · <a href="' + root + 'pages/guide.html">이용안내</a> · <a href="' + root + 'pages/privacy.html">개인정보처리방침</a> · <a href="' + root + 'pages/contact.html">문의</a></p>' +
    '</div>';
  document.body.appendChild(foot);
  if (en) foot.innerHTML = '<div class="wrap"><div><p class="footer-brand">ESGlint</p><p class="footer-tag">Business &amp; economy through an ESG lens</p><p>Read corporate choices in disclosures. Understand the economic change behind them.</p><p class="footer-copyright">© 2026 ESGlint. All rights reserved.</p></div><p><a href="' + root + 'pages/about.html">About</a> · <a href="' + root + 'pages/guide.html">Reader guide</a> · <a href="' + root + 'pages/privacy.html">Privacy</a> · <a href="' + root + 'pages/contact.html">Contact</a></p></div>';
  var credits = document.createElement('a');
  credits.href = root + 'pages/photo-credits.html';
  credits.textContent = en ? 'Photo credits' : '사진 출처';
  var footerLinks = foot.querySelector('.wrap > p');
  footerLinks.appendChild(document.createTextNode(' · '));
  footerLinks.appendChild(credits);
  var routes = {home:'index.html', posts:'posts/index.html', trends:'trends.html', about:'pages/about.html', guide:'pages/guide.html', privacy:'pages/privacy.html', contact:'pages/contact.html', 'photo-credits':'pages/photo-credits.html'};
  ['follow-the-capital','emissions-and-output','supply-chain-data-cost'].forEach(function(slug){routes[slug]='posts/'+slug+'.html';});
  var other = root + (en ? '../' : 'en/') + (routes[page] || routes.home) + location.search + location.hash;
  var language = document.createElement('a');
  language.href = other; language.hreflang = en ? 'ko' : 'en'; language.lang = en ? 'ko' : 'en';
  language.className = 'language-switch'; language.textContent = en ? '한국어' : 'English';
  language.setAttribute('aria-label', en ? 'Read this page in Korean' : '이 페이지 영어로 읽기');
  head.querySelector('nav').appendChild(language);
  var alternate = document.createElement('link');
  alternate.rel = 'alternate'; alternate.hreflang = en ? 'ko' : 'en'; alternate.href = other;
  if (!document.head.querySelector('link[rel="alternate"][hreflang]')) document.head.appendChild(alternate);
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
  var rail = document.querySelector('.article-toc');
  var related = document.querySelector('.article-body .related');
  if (rail && related) {
    var railRelated = document.createElement('section');
    railRelated.className = 'rail-related';
    var railTitle = document.createElement('h2'); railTitle.textContent = en ? 'More analysis' : '함께 읽을 분석';
    railRelated.appendChild(railTitle);
    related.querySelectorAll('a').forEach(function(link){railRelated.appendChild(link.cloneNode(true));});
    rail.appendChild(railRelated);
  }
  if (rail) {
    var mobileToc = document.createElement('details');
    mobileToc.className = 'mobile-toc';
    var tocSummary = document.createElement('summary');
    tocSummary.textContent = en ? 'In this article' : '이 글의 목차';
    mobileToc.appendChild(tocSummary);
    Array.from(rail.children).filter(function(node){return node.tagName === 'A';}).forEach(function(link){mobileToc.appendChild(link.cloneNode(true));});
    rail.parentNode.insertBefore(mobileToc, rail);
  }
  document.querySelectorAll('.article-body .tw').forEach(function(table){
    table.setAttribute('role','region'); table.setAttribute('tabindex','0');
    table.setAttribute('aria-label',en ? 'Comparison table. Scroll horizontally to view all columns.' : '비교표. 좌우로 스크롤해 전체 내용을 확인하세요.');
    var hint = document.createElement('p'); hint.className = 'table-scroll-hint';
    hint.textContent = en ? 'Scroll horizontally to view the full table.' : '표를 좌우로 밀어 전체 내용을 확인하세요.';
    table.parentNode.insertBefore(hint,table);
  });
  var analytics = document.createElement('script');
  analytics.src = new URL('analytics.js?v=1', document.currentScript.src).href;
  analytics.defer = true;
  document.body.appendChild(analytics);
})();
