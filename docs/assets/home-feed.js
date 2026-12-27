/* ESGlint 홈 자동 피드 — articles.json을 발행시각(ts) 내림차순으로 정렬해
   리드 1 + 아젠다 2 + 최신목록 6을 홈에 렌더링한다. 새 글은 articles.json에 한 줄만 추가하면 된다.
   JS가 실패하면 정적 폴백(HTML에 적힌 현재 내용)이 그대로 남는다. */
(function () {
  'use strict';
  if ((document.body.getAttribute('data-page') || '') !== 'home') return;
  var base = document.body.getAttribute('data-root') || '';
  var lang = (document.documentElement.getAttribute('lang') || 'ko').slice(0, 2);
  if (lang !== 'en') lang = 'ko';
  // Shared assets (articles.json, images) live at the site root. The EN home sits at
  // /en/ with data-root="" (correct for layout.js nav), so resolve the asset base to
  // the site root here without disturbing data-root. KO home is already at the root.
  var assetBase = (lang === 'en' && !base) ? '../' : base;

  var T = {
    ko: { read: '기사 읽기', agenda: '최신 분석', analysis: '분석', byline: 'ESGlint 편집실', crop: '크롭·리사이즈.', wm: 'Wikimedia Commons', more: '전체 기사 →' },
    en: { read: 'Read', agenda: 'Latest analysis', analysis: 'Analysis', byline: 'ESGlint editorial desk', crop: 'Cropped and resized.', wm: 'Wikimedia Commons', more: 'All articles →' }
  }[lang];

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  Promise.all([
    fetch(assetBase + 'assets/articles.json').then(function (r) { return r.json(); }),
    fetch(assetBase + 'assets/images/photo-credits.json').then(function (r) { return r.json(); }).catch(function () { return []; })
  ]).then(function (res) {
    var arts = res[0] || [], credits = res[1] || [];
    if (!arts.length) return;
    arts = arts.slice().sort(function (a, b) {
      return String(b.ts || b.date).localeCompare(String(a.ts || a.date));
    });
    var byImg = {};
    credits.forEach(function (c) { byImg[c.asset] = c; });

    function href(a) { return 'posts/' + a.slug + '.html'; }
    function img(a) { return assetBase + 'assets/images/' + a.img; }
    function L(a) { return a[lang] || {}; }

    function credit(a) {
      var c = byImg[a.img]; if (!c) return '';
      var desc = (lang === 'en' ? c.descriptionEn : c.descriptionKo) || '';
      var out = '';
      if (desc) out += esc(desc) + '. · ';
      out += '<a href="' + esc(c.source) + '" rel="noopener">' + esc(c.author || T.wm) + ' / ' + T.wm + '</a>';
      if (c.license) out += ' · <a href="' + esc(c.licenseUrl) + '" rel="license noopener">' + esc(c.license) + '</a>';
      out += ' · ' + T.crop;
      return out;
    }

    // ---- lead + agenda ----
    var leadSec = document.querySelector('section.news-lead');
    if (leadSec && arts[0]) {
      var a = arts[0], la = L(a);
      var k = la.kicker || [la.cat || ''];
      var lead =
        '<article class="lead-story">' +
          '<p class="journal-kicker">' + esc(k[0] || '') + (k[1] ? ' <span>' + esc(k[1]) + '</span>' : '') + '</p>' +
          '<h1><a href="' + href(a) + '">' + esc(la.title) + '</a></h1>' +
          '<p class="standfirst">' + esc(la.lead) + '</p>' +
          '<figure class="editorial-figure feature-illustration">' +
            '<img class="editorial-image" src="' + img(a) + '" width="1200" height="800" alt="' + esc(la.title) + '" fetchpriority="high" decoding="async">' +
            '<figcaption>' + credit(a) + '</figcaption>' +
          '</figure>' +
          '<div class="story-bottom"><span>' + T.byline + ' · ' + esc(la.date) + '</span><a href="' + href(a) + '">' + T.read + '</a></div>' +
        '</article>';
      var agenda = '<aside class="agenda"><h2>' + T.agenda + '</h2>';
      arts.slice(1, 3).forEach(function (x) {
        var lx = L(x), kx = lx.kicker || [lx.cat || ''];
        agenda +=
          '<article><a class="agenda-art" href="' + href(x) + '"><img class="agenda-image" src="' + img(x) + '" width="1200" height="800" alt="' + esc(lx.title) + '" loading="lazy" decoding="async"></a>' +
          '<p class="journal-kicker">' + esc(kx[0] || '') + '</p>' +
          '<h3><a href="' + href(x) + '">' + esc(lx.title) + '</a></h3>' +
          '<p>' + esc(lx.desc || lx.lead) + '</p>' +
          '<span class="planned">' + T.analysis + ' · ' + esc(lx.date) + '</span></article>';
      });
      agenda += '</aside>';
      leadSec.innerHTML = lead + '\n' + agenda;
    }

    // ---- latest list (next 6) ----
    var ul = document.querySelector('.home-latest ul.ll');
    if (ul) {
      var rows = arts.slice(3, 9).map(function (x) {
        var lx = L(x);
        return '<li><p class="k">' + esc(lx.cat) + '</p><h3><a href="' + href(x) + '">' + esc(lx.title) + '</a></h3><time>' + esc(lx.date) + '</time></li>';
      }).join('');
      if (rows) ul.innerHTML = rows;
    }
  }).catch(function () { /* keep static fallback */ });
})();
