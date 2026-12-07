import fs from 'node:fs';
import path from 'node:path';
const dist = 'dist';
let html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const files = fs.readdirSync(path.join(dist, 'assets'));
const jsFile = files.find((f) => f.endsWith('.js'));
const cssFile = files.find((f) => f.endsWith('.css'));
let js = fs.readFileSync(path.join(dist, 'assets', jsFile), 'utf8');
const coversDir = path.join(dist, 'covers');
for (const f of fs.readdirSync(coversDir)) {
  const uri = `data:image/png;base64,${fs.readFileSync(path.join(coversDir, f)).toString('base64')}`;
  js = js.split(`covers/${f}`).join(uri);
  html = html.split(`covers/${f}`).join(uri);
}
if (cssFile) {
  const css = fs.readFileSync(path.join(dist, 'assets', cssFile), 'utf8');
  html = html.replace(/<link rel="stylesheet"[^>]*>/, () => `<style>${css}</style>`);
}
html = html.replace(/<script type="module"[^>]*src="[^"]*"[^>]*><\/script>/, () => `<script type="module">${js}</script>`);
html = html.replace('</head>', () => '    <link rel="manifest" href="manifest.json">\n    <link rel="apple-touch-icon" href="apple-touch-icon.png">\n  </head>');
fs.writeFileSync('quran-radio.html', html);
console.log('bytes', fs.statSync('quran-radio.html').size, 'css', !!cssFile, 'leftover', (html.match(/covers\//g) || []).length);
