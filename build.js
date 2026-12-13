// 블로그 글(content/posts/*.json)을 모아 public/posts.json 하나로 만든다.
// Cloudflare Pages 빌드 명령: node build.js  /  출력 폴더: public
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'content', 'posts');
const posts = [];
for (const f of fs.existsSync(dir) ? fs.readdirSync(dir) : []) {
  if (!f.endsWith('.json')) continue;
  try {
    const p = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
    if (p.draft) continue;
    posts.push({
      id: f.replace(/\.json$/, '').replace(/[^\w-]/g, '-'),
      title: String(p.title || ''),
      date: String(p.date || '').slice(0, 10),
      cover: String(p.cover || ''),
      body: String(p.body || ''),
    });
  } catch (e) {
    console.error('건너뜀:', f, e.message);
  }
}
posts.sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
fs.writeFileSync(path.join(__dirname, 'public', 'posts.json'), JSON.stringify(posts));
console.log('posts.json:', posts.length, '개 글');
