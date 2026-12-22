// Optional: npm install --no-save esbuild && node tests/build.cjs
// Source files remain editable. Build optimized static assets after editing.
const fs = require('node:fs');
const path = require('node:path');
const esbuild = require('esbuild');
const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const write = (name, data) => fs.writeFileSync(path.join(root, name), data);
const fonts = read('fonts/fonts.css').replace(/url\(([^)]+)\)/g, 'url(fonts/$1)');
write('style.min.css', esbuild.transformSync(fonts+'\n'+read('style.css'), {loader:'css',minify:true}).code);
write('script.min.js', esbuild.transformSync(read('script.js'), {loader:'js',minify:true,target:'es2022'}).code);
