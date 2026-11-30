from pathlib import Path
root = Path('src/elara/api/static')
fixtures = '''
const fixture = {
  status: {provider: 'ollama', model: 'UI preview (fixture)'},
  model: {model: 'UI preview (fixture)', capabilities: ['completion', 'vision', 'audio'], details: {family: 'UI fixture', parameter_size: 'Preview'}, model_info: {}, inputs: {images: true, audio: true, video: true}},
  sessions: [], memories: []
};
window.fetch = async function(url) { return new Response(JSON.stringify(fixture[url.replace('/api/', '')] || {}), {status:200,headers:{'Content-Type':'application/json'}}); };
'''
html = '<!doctype html><html lang="en"><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ELARA offline UI fixture</title><style>'
html += (root / 'style.css').read_text(encoding='utf-8')
html += '</style><div id="root"></div><script>' + fixtures + '</script><script type="module">'
html += (root / 'app.js').read_text(encoding='utf-8').replace('</script', '<\\/script')
html += '</script></html>'
Path('.tools/ui-preview.html').write_text(html, encoding='utf-8')
print('Offline UI fixture prepared.')
