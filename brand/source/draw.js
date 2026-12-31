// node draw.js <path to butwhatif-films> <output folder>
const fs = require('fs'), path = require('path'), os = require('os'), http = require('http');
const { chromium } = require('playwright');
const films = path.resolve(process.argv[2]), out = path.resolve(process.argv[3]), here = __dirname;
const clip = path.join(films, 'clips/opening-v1');
const find = (u) => [here, clip, path.join(films, 'template-film'), path.join(films, 'kit')].map((d) => path.join(d, u)).find((p) => fs.existsSync(p));
const html = fs.readFileSync(path.join(clip, 'page.html'), 'utf8')
  .replace('<script src="/opening.js"></script>', '<script src="/brand.js"></script>')
  .replace(/<script>\/\/ no frame[\s\S]*?<\/script>/, '');
const srv = http.createServer((q, s) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/brand.html') { s.writeHead(200, { 'Content-Type': 'text/html' }); return s.end(html); }
  const f = find(u); if (!f) { s.writeHead(404); return s.end(); }
  let d = fs.readFileSync(f);
  if (u === '/flatkit.js') d = d.toString().replace(`const FONT = '"Avenir Next", "Helvetica Neue", Arial';`, `const FONT = '"Film Font"';`);
  s.writeHead(200, { 'Content-Type': u.endsWith('.js') ? 'text/javascript' : 'application/octet-stream' }); s.end(d);
}).listen(0);
(async () => {
  const browser = await chromium.launch(), page = await browser.newPage();
  const errors = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(`http://localhost:${srv.address().port}/brand.html?look=H&feat=navy&shape=own`);
  await page.evaluate(() => Promise.all([700, 800, 900].map((w) => document.fonts.load(w + ' 50px "Film Font"'))));
  fs.mkdirSync(out, { recursive: true });
  for (const name of ['avatar', 'banner', 'safe', 'watermark', 'logo']) {
    const url = await page.evaluate((n) => { window.ART[n](); return document.getElementById('c').toDataURL('image/png'); }, name);
    fs.writeFileSync(path.join(out, name + '.png'), Buffer.from(url.split(',')[1], 'base64'));
  }
  if (errors.length) console.log(errors);
  await browser.close(); srv.close();
})();
