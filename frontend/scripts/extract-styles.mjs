// 把 _document 中内联的 antd 提取样式拆成带 hash 的静态 CSS 文件。
// 同一份样式在多个页面间只下载一次，后续访问直接命中缓存。
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const outDir = path.resolve('out');
const cssDir = path.join(outDir, '_next', 'static', 'css');
fs.mkdirSync(cssDir, { recursive: true });

const htmlFiles = [];
const walk = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.html')) htmlFiles.push(full);
  }
};
walk(outDir);

const cache = new Map();
let extracted = 0;

for (const file of htmlFiles) {
  let html = fs.readFileSync(file, 'utf8');
  const updated = html.replace(/<style[^>]*>([\s\S]*?)<\/style>/g, (match, css) => {
    // 只处理 antd 的大块样式，保留 Next 自带的小段内联样式。
    if (css.length < 1000) return match;

    let href = cache.get(css);
    if (!href) {
      const hash = crypto.createHash('md5').update(css).digest('hex').slice(0, 12);
      href = `/_next/static/css/antd-${hash}.css`;
      fs.writeFileSync(path.join(outDir, href.slice(1)), css, 'utf8');
      cache.set(css, href);
    }
    return `<link rel="stylesheet" href="${href}">`;
  });

  if (updated !== html) {
    fs.writeFileSync(file, updated, 'utf8');
    extracted++;
  }
}

console.log(`[extract-styles] ${extracted} 个页面已外链样式，生成 ${cache.size} 个 CSS 文件`);
