import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const source=path.resolve(root,'../trackc/site_skeleton');
fs.mkdirSync(path.join(root,'dist'),{recursive:true});
for (const name of ['index.html','trends.html','assets','pages','posts','en','robots.txt','sitemap.xml']) {
  fs.cpSync(path.join(source,name),path.join(root,'dist',name),{recursive:true});
}
console.log('Prepared public HTML, styles and scripts only.');
