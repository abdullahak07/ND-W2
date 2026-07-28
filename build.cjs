const fs = require('fs');
const path = require('path');

const root = process.cwd();
const outDir = path.join(root, 'dist');

const candidates = fs.readdirSync(root, { withFileTypes: true })
  .filter((entry) => entry.isFile() && entry.name.toLowerCase().endsWith('.html'))
  .map((entry) => entry.name)
  .filter((name) => name.toLowerCase() !== 'index.html');

let source;
if (fs.existsSync(path.join(root, 'index.html'))) {
  source = path.join(root, 'index.html');
} else if (candidates.length === 1) {
  source = path.join(root, candidates[0]);
} else if (candidates.length > 1) {
  const preferred = candidates.find((name) => /week.?2|w2|cti/i.test(name));
  if (!preferred) {
    throw new Error(`Multiple HTML files found and no clear Week 2 entry file: ${candidates.join(', ')}`);
  }
  source = path.join(root, preferred);
} else {
  throw new Error('No HTML entry file found in repository root.');
}

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });
fs.copyFileSync(source, path.join(outDir, 'index.html'));

console.log(`BUILD PASS: copied ${path.basename(source)} to dist/index.html`);
