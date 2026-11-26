const fs = require('fs');
const path = require('path');

async function download(url, dest) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch ${url}: ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(dest, buf);
}

(async () => {
  const vendorDir = path.join(__dirname, '..', 'www', 'vendor');
  fs.mkdirSync(vendorDir, { recursive: true });

  await download('https://cdn.tailwindcss.com/3.4.17', path.join(vendorDir, 'tailwind.js'));
  await download('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js', path.join(vendorDir, 'three.min.js'));

  const indexPath = path.join(__dirname, '..', 'www', 'index.html');
  let html = fs.readFileSync(indexPath, 'utf8');
  html = html
    .replace('https://cdn.tailwindcss.com/3.4.17', './vendor/tailwind.js')
    .replace('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js', './vendor/three.min.js')
    .replace(/<link[^>]*fonts\.(googleapis|gstatic)\.com[^>]*>\s*/g, '');

  fs.writeFileSync(indexPath, html, 'utf8');
  console.log('Bundled offline vendor scripts into www/vendor/');
})();
