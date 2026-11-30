const cache = require('C:/Program Files/nodejs/node_modules/npm/node_modules/cacache');
const path = require('node:path');
const source = 'C:/Users/ASUS/AppData/Local/npm-cache/_cacache';
const target = path.resolve('.tools/npm-cache/_cacache');
const names = new Set(['react','react-dom','scheduler','lucide-react','@types/react','@types/react-dom','@types/node','@types/estree','csstype','typescript','vite','esbuild','rollup','fdir','picomatch','postcss','tinyglobby','nanoid','picocolors','source-map-js','fsevents','undici-types']);
(async () => {
  const entries = await cache.ls(source); let count = 0;
  for (const key of Object.keys(entries)) {
    const prefix = 'make-fetch-happen:request-cache:https://registry.npmjs.org/';
    if (!key.startsWith(prefix)) continue;
    const name = decodeURIComponent(key.slice(prefix.length)).split('/-/')[0];
    if (!names.has(name) && !name.startsWith('@rollup/') && !name.startsWith('@esbuild/')) continue;
    const item = await cache.get(source, key);
    await cache.put(target, key, item.data, { metadata: item.metadata }); count++;
  }
  console.log(`Prepared ${count} locally cached package entries.`);
})();
