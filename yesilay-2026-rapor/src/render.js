// Kullanım: node render.js still <klasör> t1 t2 ...   |   node render.js video <çıktı.mp4> [oto] [işçi]
const http = require('http'), fs = require('fs'), path = require('path'), { spawn, execFileSync } = require('child_process'), { chromium } = require('playwright');
const root = path.join(__dirname, '..');
const srv = http.createServer((q, r) => { const u = q.url.split('?')[0]; const f = u.startsWith('/fonts/') ? path.join(root, u) : path.join(__dirname, u === '/' ? 'index.html' : u); if (!f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2' }[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
(async () => {
  await new Promise(r => srv.listen(0, r)); const url = `http://127.0.0.1:${srv.address().port}/`; const [mode, out, ...rest] = process.argv.slice(2);
  const br = await chromium.launch(); const open = async () => { const p = await br.newPage(); p.on('pageerror', e => console.error('HATA', e.message)); p.on('console', m => m.type() === 'error' && console.error(m.text())); await p.goto(url); await p.waitForFunction('window.READY', null, { timeout: 120000 }); return p; };
  const grab = async (p, t, n, type = 'image/jpeg') => Buffer.from(await p.evaluate(([t, n, ty]) => { render(t, n); return cv.toDataURL(ty, .97).split(',')[1]; }, [t, n, type]), 'base64');
  if (mode === 'still') { const p = await open(); fs.mkdirSync(out, { recursive: true }); for (const t of rest) fs.writeFileSync(path.join(out, `f_${(+t).toFixed(2).padStart(5, '0')}.png`), await grab(p, +t, 1, 'image/png')); }
  else {
    const n = rest[0] || 'oto', K = +(rest[1] || 4), FPS = 30, N = 56 * FPS, per = Math.ceil(N / K), t0 = Date.now(), parts = [];
    await Promise.all(Array.from({ length: K }, async (_, k) => {
      const p = await open(), f = `${out}.p${k}.mp4`; parts[k] = f;
      const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-vf', 'scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p', '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-g', '30', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', f], { stdio: ['pipe', 'inherit', 'inherit'] });
      for (let i = k * per; i < Math.min(N, (k + 1) * per); i++) { if (!ff.stdin.write(await grab(p, i / FPS, n))) await new Promise(r => ff.stdin.once('drain', r)); }
      ff.stdin.end(); await new Promise(r => ff.on('close', r)); console.log('parça', k, ((Date.now() - t0) / 1000).toFixed(0) + 's');
    }));
    fs.writeFileSync(out + '.txt', parts.map(p => `file '${path.resolve(p)}'`).join('\n')); execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', out + '.txt', '-c', 'copy', out]); parts.concat(out + '.txt').forEach(f => fs.unlinkSync(f));
  }
  await br.close(); srv.close();
})();
