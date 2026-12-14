// Package Bella's core styles and controls with its HTML for reliable loading.
const fs = require('node:fs');
const vm = require('node:vm');
const root = require('node:path').resolve(__dirname, '../bellas');
const htmlPath = root + '/index.html';
let html = fs.readFileSync(htmlPath, 'utf8');
const css = fs.readFileSync(root + '/style.css', 'utf8');
const js = fs.readFileSync(root + '/app.js', 'utf8');
new vm.Script(js, { filename: 'bellas/app.js' });
if (css.includes('</style') || js.includes('</script')) throw new Error('Unsafe inline closing tag');
const style = /<link\b[^>]*href="style\.css(?:\?[^"]*)?"[^>]*\/?\s*>/;
const code = /<script\b[^>]*src="app\.js(?:\?[^"]*)?"[^>]*><\/script>/;
if (!style.test(html) || !code.test(html)) throw new Error('Bella’s asset references are missing');
html = html.replace(style, () => '<style id="bellas-core-styles">' + css + '</style>');
html = html.replace(code, () => '<script id="bellas-core-script">' + js + '</script>');
fs.writeFileSync(htmlPath, html);
console.log('Bella’s styling and menu controls packaged into index.html.');
