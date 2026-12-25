// Optional single-file exports for GitHub's upload form and offline use.
import {mkdirSync, readFileSync, writeFileSync} from 'node:fs';
const file = path => new URL(path, import.meta.url);
const read = path => readFileSync(file(path), 'utf8');
const scripts = [];
const html = read('index.html')
  .replace(/<link rel="stylesheet" href="(\.\/assets\/[^"]+\.css)">/g,
    (_, path) => `<style>\n${read(path)}</style>`)
  .replace(/<script defer src="(\.\/assets\/[^"]+\.js)"><\/script>/g, (_, path) => {
    scripts.push(`<script>\n${read(path)}\n</script>`);
    return '';
  })
  .replace('</body>', () => scripts.join('\n') + '\n</body>');

if (!html.includes('<style>') || !scripts.length || /(?:href|src)="\.\/assets\//.test(html)) {
  throw new Error('静态资源未完整打包，请检查 index.html 的资源引用。');
}
mkdirSync(file('github-pages/'), {recursive:true});
writeFileSync(file('github-pages/index.html'), html);
writeFileSync(file('赛博三件套.html'), html);
