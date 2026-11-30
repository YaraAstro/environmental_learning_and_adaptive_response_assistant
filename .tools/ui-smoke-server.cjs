const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve('src/elara/api/static');
const assets = { '/': ['index.html', 'text/html'], '/app.js': ['app.js', 'text/javascript'], '/style.css': ['style.css', 'text/css'] };
const sessions = [], memories = [];
const server = http.createServer(async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const file = assets[req.url];
  if (file) { res.setHeader('Content-Type', file[1]); return res.end(fs.readFileSync(path.join(root, file[0]))); }
  res.setHeader('Content-Type', 'application/json');
  let value;
  if (req.url === '/api/status') value = {provider:'ollama', model:'UI smoke test (fixture)'};
  else if (req.url === '/api/model') value = {model:'UI smoke test (fixture)', capabilities:['completion','vision','audio'], details:{family:'test',parameter_size:'fixture'}, model_info:{}, inputs:{images:true,audio:true,video:true}, limits:{text_characters:24000, output_tokens:1024, timeout_seconds:300}};
  else if (req.url === '/api/sessions') value = sessions;
  else if (req.url === '/api/memories') value = memories;
  else { res.statusCode = 404; value = {detail:'UI fixture only'}; }
  res.end(JSON.stringify(value));
});
server.on('error', error => { console.error(error.message); process.exitCode = 1; });
server.listen(0, '127.0.0.1', () => console.log(`UI fixture: http://127.0.0.1:${server.address().port}`));
