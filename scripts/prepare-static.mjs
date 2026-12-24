import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {applyPublicationDesign} from './publication-design.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const source=path.resolve(root,'../trackc/site_skeleton');
applyPublicationDesign(source);
fs.mkdirSync(path.join(root,'dist'),{recursive:true});
for (const name of ['index.html','trends.html','assets','pages','posts','en','zh','robots.txt','sitemap.xml']) {
  fs.cpSync(path.join(source,name),path.join(root,'dist',name),{recursive:true});
}
console.log('Prepared public HTML, styles and scripts only.');
