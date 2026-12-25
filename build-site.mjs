import { cpSync, existsSync } from 'node:fs';
for (const name of ['index.html', 'hero.js', 'style.css', 'nguon-anh.html', 'assets/startup/opening-poster.webp']) {
  if (!existsSync('site/' + name)) throw new Error('Missing site/' + name);
}
cpSync('site', 'public', {recursive:true});
