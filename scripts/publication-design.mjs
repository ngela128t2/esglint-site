import fs from 'node:fs';
import path from 'node:path';
export function applyPublicationDesign(root){
  function walk(dir){for(const f of fs.readdirSync(dir,{withFileTypes:true})){
    const file=path.join(dir,f.name);if(f.isDirectory()){walk(file);continue;}if(!file.endsWith('.html'))continue;
    let h=fs.readFileSync(file,'utf8');const en=/<html lang="en"/.test(h);
    const editedLanguage=en||/<html lang="ko"/.test(h);
    if(editedLanguage&&h.includes('class="journal-home"')){
      h=h.replace(/<p class="reader-promise">[\s\S]*?<\/p>/,'').replace(/<div class="reporting-box">[\s\S]*?<\/div>/,'').replace(/<section class="editor-note">[\s\S]*?<\/section>/,'');
      const topics=`<section class="topic-strip" aria-label="${en?'Sections':'분야별 기사'}"><h2>${en?'Sections':'분야별'}</h2><a href="posts/index.html?category=management">${en?'Business':'경영'}</a><a href="posts/index.html?category=disclosure">${en?'Disclosure':'공시'}</a><a href="posts/index.html?category=economy">${en?'Economy':'경제'}</a><a href="posts/index.html">${en?'All articles':'전체 기사'}</a></section>`;
      h=h.replace(/<section class="journal-desk">[\s\S]*?<\/section>/,topics);
      h=h.replace(/<div class="edition-line">[\s\S]*?<\/div>/,`<div class="edition-line"><span>${en?'ESG · Business · Disclosure · Economy':'ESG 경영·공시·경제'}</span><span>${en?'Company analysis':'기업 공시 분석'}</span></div>`);
      h=h.replace(/COVER STORY <span>[\s\S]*?<\/span>/,en?'Disclosure <span>Microsoft</span>':'공시 <span>Microsoft</span>');
      h=h.replace(/<aside class="agenda"><h2>[\s\S]*?<\/h2>/,`<aside class="agenda"><h2>${en?'Company analysis':'기업 분석'}</h2>`);
      h=h.replace(/<p class="journal-kicker">BUSINESS<\/p>/g,`<p class="journal-kicker">${en?'Business':'경영'}</p>`).replace(/<p class="journal-kicker">ECONOMY<\/p>/g,`<p class="journal-kicker">${en?'Supply chains':'공급망'}</p>`);
      h=h.replaceAll('실제 공시 사례 읽기','기사 읽기').replaceAll('Read the company case','Read article').replaceAll('ESG 흐름 한눈에','ESG 주요 일정').replaceAll('ESG at a glance','ESG timeline').replaceAll('글로벌 GLOBAL','글로벌').replaceAll('한국 KOREA','한국');
      h=h.replace(/<h1>([\s\S]*?)<\/h1>/,(_,s)=>`<h1>${s.replace(/<br>\s*/g,' ')}</h1>`);
    }
    h=h.replace(/<aside class="article-takeaways insight-answer">[\s\S]*?<\/aside>/,'').replace(/layout\.js\?v=\d+/g,'layout.js?v=17');
    if(editedLanguage){
      for(const [code,label]of [['BUSINESS',en?'Business':'경영'],['DISCLOSURE',en?'Disclosure':'공시'],['ECONOMY',en?'Economy':'경제']])h=h.replaceAll(`class="journal-kicker">${code} · `,`class="journal-kicker">${label} · `);
      h=h.replaceAll('<h2>More analysis</h2>','<h2>Related articles</h2>').replaceAll('<h2>함께 읽을 분석</h2>','<h2>관련 기사</h2>');
    }
    const route=path.relative(root,file).split(path.sep).join('/').replace(/^(en|zh)\//,'');
    const available=['ko','en','zh'].filter(code=>{
      const base=path.join(root,code==='ko'?'':code);
      return fs.existsSync(path.join(base,'index.html'))&&fs.existsSync(path.join(base,route));
    }).join(',');
    h=h.replace(/ data-available-languages="[^"]*"/g,'').replace(/<body\b/,`<body data-available-languages="${available}"`);
    const css=path.relative(path.dirname(file),path.join(root,'assets/publication.css')).split(path.sep).join('/');
    if(!h.includes('data-publication'))h=h.replace('</head>',`<link rel="stylesheet" href="${css}?v=1" data-publication></head>`);
    fs.writeFileSync(file,h);
  }}walk(root);
}
