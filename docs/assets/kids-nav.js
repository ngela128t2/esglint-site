/* ESGlint 어린이 지구 돋보기 — 왼쪽 '탐험 지도'(전체 주제 타임라인) + 메인 사이트 버튼.
   주제 목록을 여기서 한 번만 관리하면 모든 kids 페이지에 자동으로 뜬다. */
(function () {
  'use strict';
  var root = document.body.getAttribute('data-root') || '';
  var cur = document.body.getAttribute('data-page') || '';

  // 전체 주제(발행 순서). live:true = 읽을 수 있음, false = 준비 중.
  var TOPICS = [
    { page: 'kids-what-is-esg',       href: 'what-is-esg.html',                 t: 'ESG가 뭐야?',           color: '#f0a93a', live: true },
    { page: 'kids-plastic-triangle', href: 'plastic-triangle.html',           t: '플라스틱 삼각형 속 숫자', color: '#35b06a', live: true },
    { page: 'kids-electricity',      href: 'where-electricity-comes-from.html', t: '전기는 어디에서 올까?',   color: '#4aa3e0', live: true },
    { page: 'kids-climate',          href: 'why-earth-is-warming.html',          t: '지구가 더워진다는 건?',   color: '#ff7a5c', live: true },
    { page: 'kids-carbon-footprint', href: 'carbon-footprint.html',             t: '탄소발자국이 뭐야?',      color: '#c67b3e', live: true },
    { page: 'kids-water',            href: 'where-water-goes.html',             t: '버린 물은 어디로 갈까?',  color: '#2f8fd0', live: true },
    { page: 'kids-food',             href: 'food-waste-and-earth.html',          t: '남긴 음식과 지구',        color: '#ffc63d', live: true },
    { page: 'kids-greenwashing',     href: 'is-it-really-green.html',           t: "'친환경'이면 다 친환경일까?", color: '#1f8a4c', live: true },
    { page: 'kids-biodiversity',     href: 'why-many-living-things.html',        t: '왜 여러 생물이 필요할까?', color: '#8bba3f', live: true },
    { page: 'kids-forest',           href: 'why-forests-matter.html',           t: '숲은 왜 중요할까?',       color: '#2f8f54', live: true },
    { page: 'kids-can-trees-cancel-carbon', href: 'can-trees-cancel-carbon.html', t: '나무 심으면 온실가스가 사라질까?', color: '#3f9d5a', live: true },
    { page: 'kids-make-clothes-last-longer', href: 'make-clothes-last-longer.html', t: '옷을 오래 입는 계획', color: '#b06fa0', live: true },
    { page: 'kids-climate-promise-needs-plan', href: 'climate-promise-needs-plan.html', t: '약속엔 계획이 필요해', color: '#e4894f', live: true },
    { page: 'kids-fair-starting-line-for-waste', href: 'fair-starting-line-for-waste.html', t: '쓰레기 줄이기, 출발선 맞추기', color: '#3f9d9d', live: true },
    { page: 'kids-what-counts-in-waste-goal', href: 'what-counts-in-waste-goal.html', t: '줄이기 약속, 무엇까지 셀까?', color: '#6a8ec9', live: true },
    { page: 'kids-check-our-cup-goal', href: 'check-our-cup-goal.html', t: '컵 줄이기, 잘하고 있을까?', color: '#3fa39a', live: true },
    { page: 'kids-plan-check-or-result-check', href: 'plan-check-or-result-check.html', t: '계획 검사와 결과 확인', color: '#8b70b5', live: true },
    { page: 'kids-paper-per-worksheet', href: 'paper-per-worksheet.html', t: '양면인데 왜 종이를 더 썼을까?', color: '#4b86c6', live: true },
    { page: 'kids-measured-or-estimated-water', href: 'measured-or-estimated-water.html', t: '남은 물, 직접 재기와 어림하기', color: '#287ba1', live: true },
    { page: 'kids-correct-our-waste-record', href: 'correct-our-waste-record.html', t: '틀린 숫자, 어떻게 고칠까?', color: '#35765b', live: true },
    { page: 'kids-check-our-lunch-notes', href: 'check-our-lunch-notes.html', t: '친구도 우리 반 잔반 기록을 확인할 수 있을까?', color: '#397346', live: true },
    { page: 'kids-share-our-bike-goal', href: 'share-our-bike-goal.html', t: '자전거 등교 약속을 못 지켰다면 뭐라고 알릴까?', color: '#397346', live: true }
  ];

  var stops = TOPICS.map(function (x) {
    var isCur = x.page === cur;
    var cls = 'kids-stop' + (isCur ? ' current' : '') + (x.live ? '' : ' soon');
    var dotStyle = 'border-color:' + x.color + (isCur ? ';background:' + x.color : '');
    var label = x.t + (x.live ? '' : ' <em>곧</em>');
    var inner = '<span class="dot" style="' + dotStyle + '"></span><span class="t">' + label + '</span>';
    if (x.live && !isCur) return '<a class="' + cls + '" href="' + x.href + '">' + inner + '</a>';
    return '<span class="' + cls + '">' + inner + '</span>';
  }).join('');

  var rail = document.createElement('aside');
  rail.className = 'kids-rail';
  rail.setAttribute('aria-label', '주제 지도');
  rail.innerHTML =
    '<p class="kids-rail-title">탐험 지도</p>' +
    '<nav class="kids-trail">' + stops + '</nav>' +
    '<a class="kids-tomain" href="' + root + 'index.html">어른 신문 ESGlint →</a>';

  var main = document.querySelector('main');
  if (main && main.parentNode) {
    var shell = document.createElement('div');
    shell.className = 'kids-shell';
    main.parentNode.insertBefore(shell, main);
    shell.appendChild(rail);
    shell.appendChild(main);
  }
})();
