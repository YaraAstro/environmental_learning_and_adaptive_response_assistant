const cache = require('C:/Program Files/nodejs/node_modules/npm/node_modules/cacache');
const semver = require('C:/Program Files/nodejs/node_modules/npm/node_modules/semver');
const path = require('node:path');
const target = path.resolve('.tools/npm-cache/_cacache');
(async () => {
  const entries = await cache.ls(target);
  const prefix = 'make-fetch-happen:request-cache:';
  let count = 0;
  for (const key of Object.keys(entries)) {
    if (key.includes('/-/')) continue;
    const item = await cache.get(target, key);
    let data;
    try { data = JSON.parse(item.data); } catch { continue; }
    if (!data.versions) continue;
    const versions = Object.fromEntries(Object.entries(data.versions).filter(([v, info]) => entries[prefix + info.dist?.tarball]));
    const available = Object.keys(versions).filter(v => semver.valid(v)).sort(semver.rcompare);
    if (!available.length) continue;
    data.versions = versions;
    data['dist-tags'] = { latest: available.find(v => !semver.prerelease(v)) || available[0] };
    await cache.put(target, key, JSON.stringify(data), { metadata: item.metadata }); count++;
  }
  console.log(`Prepared offline metadata for ${count} packages with cached archives.`);
})();
