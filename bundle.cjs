// Optional offline distribution. The project already runs directly from index.html.
const fs = require('node:fs');
const inline = (file) => fs.readFileSync(file, 'utf8');
const page = inline('index.html')
  .replace(
    /<link rel="stylesheet" href="([^"]+)"\s*\/?>/,
    (_, file) => '<style>\n' + inline(file) + '\n</style>',
  )
  .replace(/<script src="([^"]+)"><\/script>/g, (_, file) => '<script>\n' + inline(file) + '\n</script>');
const bundled = page
  .replace(
    "gallery.src='assets/gallery.png'",
    "gallery.src='data:image/png;base64," + fs.readFileSync('assets/gallery.png').toString('base64') + "'",
  )
  .replace(
    "gallery.src = 'assets/gallery.png'",
    "gallery.src = 'data:image/png;base64," +
      fs.readFileSync('assets/gallery.png').toString('base64') +
      "'",
  );
if (!bundled.includes('data:image/png;base64,')) throw Error('Missing artwork');
fs.writeFileSync(
  process.argv[2] || 'Eclipse.html',
  process.argv[3] === 'library' ? bundled.replace('<body>', '<body data-start="library">') : bundled,
);
