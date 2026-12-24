import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../../trackc/site_skeleton');
const photos=JSON.parse(fs.readFileSync(path.join(root,'assets/images/photo-credits.json'),'utf8'));
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;');
function caption(p,en){return `${en?p.descriptionEn:p.descriptionKo}. ${en?'File photo':'자료사진'} · <a href="${p.source}" rel="noopener">${esc(p.author)} / Wikimedia Commons</a> · <a href="${p.licenseUrl}" rel="license noopener">${esc(p.license)}</a> · ${en?'Cropped and resized.':'크롭·리사이즈.'}`;}
function walk(dir){for(const f of fs.readdirSync(dir,{withFileTypes:true})){const file=path.join(dir,f.name);if(f.isDirectory())walk(file);else if(file.endsWith('.html')){
  let h=fs.readFileSync(file,'utf8');const en=h.includes('<html lang="en"');
  for(const p of photos)for(const old of [p.originalAsset,...(p.legacyAssets||[])])h=h.replaceAll(old,p.asset);
  h=h.replace(/<figure class="editorial-figure[^>]*>[\s\S]*?<\/figure>/g,figure=>{
    const p=photos.find(p=>figure.includes(p.asset));if(!p)return figure;
    return figure.replace(/alt="[^"]*"/,`alt="${esc(en?p.descriptionEn:p.descriptionKo)}"`).replace(/<figcaption>[\s\S]*?<\/figcaption>/,`<figcaption>${caption(p,en)}</figcaption>`);
  });
  h=h.replace(/<img[^>]+>/g,img=>{const p=photos.find(p=>img.includes(p.asset));return p?img.replace(/alt="[^"]*"/,`alt="${esc(en?p.descriptionEn:p.descriptionKo)}"`):img;});
  fs.writeFileSync(file,h);
}}}
walk(root);
for(const en of [false,true]){
  const prefix=en?'../../':'../';
  const title=en?'Photo credits — ESGlint':'사진 출처 — ESGlint';
  const html=`<!doctype html><html lang="${en?'en':'ko'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><meta name="robots" content="noindex,follow"><link rel="stylesheet" href="${prefix}assets/style.css"><link rel="stylesheet" href="${prefix}assets/newsroom.css?v=2" data-newsroom></head><body data-root="../" data-page="photo-credits"><main><div class="wrap"><h1>${en?'Photo credits':'사진 출처'}</h1><p>${en?'The photographs are contextual file images. They do not depict the fictional companies or establish the numerical results in our examples. Dates are capture dates from the source, where available.':'사진은 기사 주제를 설명하는 자료사진입니다. 기사의 가상 기업이나 계산 사례의 현장이 아니며, 사진만으로 배출량이나 경영 성과를 판단할 수 없습니다. 촬영일은 원본에 명시된 경우에만 표시합니다.'}</p>${photos.map(p=>`<section><h2>${en?p.descriptionEn:p.descriptionKo}</h2><figure class="editorial-figure"><img src="${prefix}assets/images/${p.asset}" width="1200" height="800" alt="${esc(en?p.descriptionEn:p.descriptionKo)}" loading="lazy" decoding="async"><figcaption>${caption(p,en)}</figcaption></figure><p>${en?'These resized/cropped versions retain the source photo’s stated licence. The CC BY-SA 4.0 adaptation is offered under that same licence.':'리사이즈·크롭한 사진에도 원본에 표시된 이용 조건을 적용합니다. CC BY-SA 4.0 사진의 수정본 역시 동일한 라이선스로 제공합니다.'}</p></section>`).join('')}</div></main><script src="${prefix}assets/layout.js?v=13"></script></body></html>`;
  const currentScope=html.replace('The photographs are contextual file images. They do not depict the fictional companies or establish the numerical results in our examples. Dates are capture dates from the source, where available.','Photographs are captioned with their location and capture date where known. They illustrate the reporting context; a photograph is not evidence for a company-wide emissions figure or financial result.').replace('사진은 기사 주제를 설명하는 자료사진입니다. 기사의 가상 기업이나 계산 사례의 현장이 아니며, 사진만으로 배출량이나 경영 성과를 판단할 수 없습니다. 촬영일은 원본에 명시된 경우에만 표시합니다.','사진별 장소와 촬영 시점은 캡션에 표시합니다. 기사 주제를 설명하는 자료사진이며, 사진 자체가 기업 전체의 배출량이나 재무 성과를 입증하는 것은 아닙니다. 촬영일은 원본에 명시된 경우에만 표시합니다.');
  fs.writeFileSync(path.join(root,en?'en':'','pages/photo-credits.html'),currentScope);
}
console.log('Replaced illustrations with credited documentary photographs in both languages.');
