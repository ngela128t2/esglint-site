import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const source=path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../trackc/site_skeleton');
const art={
  'follow-the-capital': ['energy-transition','공장과 재생에너지 설비를 연결한 산업 전환 삽화','Industrial transition linking factories and renewable energy infrastructure'],
  'emissions-and-output': ['disclosure','공시 보고서를 확대경으로 살펴보는 개념 삽화','Conceptual illustration of examining corporate disclosures'],
  'supply-chain-data-cost': ['global-supply','항구와 국제 물류를 연결한 공급망 삽화','Editorial illustration of a port and international supply chains']
};
function image(slug,base,en,cls,lead=false){
  const [asset,ko,eng]=art[slug];
  return `<img class="${cls}" src="${base}assets/images/${asset}.webp" width="1200" height="800" alt="${en?eng:ko}" ${lead?'fetchpriority="high"':'loading="lazy"'} decoding="async">`;
}
function figure(slug,base,en,cls){return `<figure class="editorial-figure ${cls}">${image(slug,base,en,'editorial-image',cls==='feature-illustration')}<figcaption>${en?'ESGlint · AI-generated editorial illustration. Not a documentary photograph.':'ESGlint · AI 생성 편집 삽화. 실제 현장 사진이 아닙니다.'}</figcaption></figure>`;}
for(const en of [false,true]){
  const dir=path.join(source,en?'en':'');
  const assetBase=en?'../':'';
  const home=path.join(dir,'index.html');let html=fs.readFileSync(home,'utf8');
  if(!html.includes('class="editorial-figure feature-illustration"')) html=html.replace('<div class="reporting-box">',figure('follow-the-capital',assetBase,en,'feature-illustration')+'<div class="reporting-box">');
  for(const slug of ['emissions-and-output','supply-chain-data-cost']){
    const marker=`<article><p class="journal-kicker">${slug==='emissions-and-output'?'DISCLOSURE':'ECONOMY'}</p>`;
    if(!html.includes(`class="agenda-art" href="posts/${slug}.html"`))html=html.replace(marker,`<article><a class="agenda-art" href="posts/${slug}.html">${image(slug,assetBase,en,'agenda-image')}</a><p class="journal-kicker">${slug==='emissions-and-output'?'DISCLOSURE':'ECONOMY'}</p>`);
  }
  fs.writeFileSync(home,html);
  const index=path.join(dir,'posts/index.html');let archive=fs.readFileSync(index,'utf8');
  for(const slug of Object.keys(art)){
    const p=path.join(dir,'posts',slug+'.html');let post=fs.readFileSync(p,'utf8');
    if(!post.includes('class="editorial-figure article-art"'))post=post.replace('<article class="article-body">','<article class="article-body">'+figure(slug,en?'../../':'../',en,'article-art'));
    if(!post.includes('property="og:image"'))post=post.replace('</head>',`<meta property="og:image" content="https://esglint.com/assets/images/${art[slug][0]}.webp"><meta name="twitter:image" content="https://esglint.com/assets/images/${art[slug][0]}.webp"></head>`).replace('name="twitter:card" content="summary"','name="twitter:card" content="summary_large_image"');
    fs.writeFileSync(p,post);
    const link=`<div><h2><a href="${slug}.html">`;
    if(!archive.includes(`class="archive-art" href="${slug}.html"`))archive=archive.replace(link,`<div><a class="archive-art" href="${slug}.html">${image(slug,en?'../../':'../',en,'archive-image')}</a><h2><a href="${slug}.html">`);
  }
  fs.writeFileSync(index,archive);
}
console.log('Editorial images added to Korean and English home, archive and analysis pages.');
