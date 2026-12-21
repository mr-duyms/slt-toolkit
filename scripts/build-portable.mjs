import fs from 'node:fs';
import path from 'node:path';

const distAssets = path.join('dist', 'assets');
const files = fs.readdirSync(distAssets);
const cssFile = files.find((f) => f.endsWith('.css'));
const jsFile = files.find((f) => f.endsWith('.js'));

if (!cssFile || !jsFile) {
  throw new Error('Missing built CSS or JS in dist/assets');
}

const css = fs.readFileSync(path.join(distAssets, cssFile), 'utf8');
const js = fs
  .readFileSync(path.join(distAssets, jsFile), 'utf8')
  .replace(/<\/script>/gi, '<\\/script>');

const html = `<!doctype html>
<html lang="en-NZ">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>SLT Clinical Toolkit</title>
  <style>${css}</style>
</head>
<body>
  <div id="root"></div>
  <script type="module">${js}</script>
</body>
</html>
`;

fs.writeFileSync('SLT_Clinical_Toolkit_Portable.html', html, 'utf8');
console.log('Generated SLT_Clinical_Toolkit_Portable.html (' + Buffer.byteLength(html) + ' bytes)');
