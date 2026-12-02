// Trang sửa tay 1 thiết kế: bấm chọn chữ / ảnh, bấm đúp gõ sửa, kéo dời, cỡ chữ, màu KOI, đổi ảnh, Lưu + Xuất (vào Downloads/KOI-thiet-ke).
// node sua.mjs <thư mục thiết kế> [file=thiet-ke.html]
// Chạy trên chính máy người dùng (127.0.0.1:5293), tự mở trình duyệt. Mỗi lúc 1 thiết kế. Tự tắt sau 24 giờ không ai mở.
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import { execFileSync, spawn } from 'node:child_process'
import { fileURLToPath, pathToFileURL } from 'node:url'

const KOI = path.dirname(fileURLToPath(import.meta.url))
const DIR = path.resolve(process.argv[2])
const FILE = process.argv[3] || 'thiet-ke.html'
const PFX = pathToFileURL(KOI).href + '/'
const HOST = '127.0.0.1'
const PORT = 5293
let lanCuoi = Date.now()
setInterval(() => { if (Date.now() - lanCuoi > 24 * 3600e3) process.exit(0) }, 600e3)

const LOAI = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.ttf': 'font/ttf', '.pdf': 'application/pdf' }

function guiFile(res, f) {
  if (!fs.existsSync(f) || !fs.statSync(f).isFile()) { res.writeHead(404); return res.end() }
  res.writeHead(200, { 'Content-Type': LOAI[path.extname(f).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' })
  fs.createReadStream(f).pipe(res)
}
const docBody = req => new Promise(r => { const c = []; req.on('data', d => c.push(d)); req.on('end', () => r(Buffer.concat(c))) })
const trong = (goc, f) => { const p = path.resolve(goc, '.' + f); return p.startsWith(goc + path.sep) ? p : null }

function dung() {
  return execFileSync(process.execPath, [path.join(KOI, 'dung.mjs'), path.join(DIR, FILE)], { cwd: KOI, encoding: 'utf8' })
}

http.createServer(async (req, res) => {
  lanCuoi = Date.now()
  const u = new URL(req.url, 'http://x')
  try {
    if (u.pathname === '/') { res.writeHead(200, { 'Content-Type': LOAI['.html'] }); return res.end(TRANG) }
    if (u.pathname === '/__sua.js') { res.writeHead(200, { 'Content-Type': LOAI['.js'] }); return res.end(KHUNG) }
    if (u.pathname.startsWith('/__koi/')) return guiFile(res, trong(KOI, decodeURIComponent(u.pathname.slice(6))))
    if (u.pathname.startsWith('/tk/')) {
      const f = trong(DIR, decodeURIComponent(u.pathname.slice(3)))
      if (f && f.endsWith('.html') && fs.existsSync(f)) {
        const h = fs.readFileSync(f, 'utf8').replaceAll(PFX, '/__koi/').replace('</body>', '<script src="/__sua.js"></script></body>')
        res.writeHead(200, { 'Content-Type': LOAI['.html'], 'Cache-Control': 'no-store' }); return res.end(h)
      }
      return guiFile(res, f)
    }
    if (u.pathname === '/anh' && req.method === 'POST') {
      const ten = 'anh-' + Date.now() + (path.extname(u.searchParams.get('ten') || '.jpg').toLowerCase() || '.jpg')
      fs.writeFileSync(path.join(DIR, ten), await docBody(req))
      res.writeHead(200, { 'Content-Type': 'application/json' }); return res.end(JSON.stringify({ ten }))
    }
    if (u.pathname === '/luu' && req.method === 'POST') {
      let h = (await docBody(req)).toString('utf8')
      h = '<!doctype html>\n' + h.replace(/<script src="\/__sua\.js"><\/script>/, '').replaceAll('/__koi/', PFX)
      const goc = path.join(DIR, FILE)
      const bak = path.join(DIR, '.ban-cu'); fs.mkdirSync(bak, { recursive: true })
      fs.copyFileSync(goc, path.join(bak, `${Date.now()}-${FILE}`))
      fs.writeFileSync(goc, h)
      let log = dung()
      if (u.searchParams.get('xuat')) {
        const xuat = path.join(os.homedir(), 'Downloads', 'KOI-thiet-ke'); fs.mkdirSync(xuat, { recursive: true })
        for (const duoi of ['.png', '.pdf']) {
          const f = path.join(DIR, FILE.replace(/\.html$/, duoi))
          if (!fs.existsSync(f)) continue
          const dich = path.join(xuat, `KOI_${path.basename(path.dirname(DIR))}_${path.basename(DIR)}${duoi}`)
          fs.copyFileSync(f, dich); log += `Đã xuất: ${dich}\n`
        }
      }
      res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' }); return res.end(log)
    }
    res.writeHead(404); res.end()
  } catch (e) { res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' }); res.end(String(e.stdout || '') + String(e.stderr || '') + e.message) }
}).listen(PORT, HOST, () => {
  const url = `http://${HOST}:${PORT}`
  console.log(`Trang sửa tay: ${url}  (${path.join(DIR, FILE)})`)
  const mo = process.platform === 'win32' ? ['cmd', ['/c', 'start', '', url]] : [process.platform === 'darwin' ? 'open' : 'xdg-open', [url]]
  if (!process.env.KOI_SUA_KHONG_MO) try { spawn(mo[0], mo[1], { stdio: 'ignore', detached: true }).unref() } catch {}
})

// Script chạy trong khung thiết kế: chọn, gõ, kéo. Nói chuyện với trang ngoài bằng postMessage.
const KHUNG = `(() => {
  const st = document.createElement('style')
  st.textContent = '[data-sua],[data-anh]{cursor:pointer}[data-sua]:hover,[data-anh]:hover{outline:2px dashed rgba(220,110,45,.6);outline-offset:4px}.__chon{outline:3px solid #DC6E2D!important;outline-offset:4px}[contenteditable]{cursor:text}'
  document.head.appendChild(st)
  let chon = null, keo = null
  const bao = () => parent.postMessage({ chon: chon && (chon.dataset.sua ? { loai: 'chu', ten: chon.dataset.sua, co: parseFloat(getComputedStyle(chon).fontSize) } : { loai: 'anh', ten: chon.dataset.anh }) }, '*')
  const lech = e => (e.style.translate || '0px 0px').split(' ').map(parseFloat).concat(0).slice(0, 2)
  document.addEventListener('pointerdown', e => {
    const t = e.target.closest('[data-sua],[data-anh]')
    if (chon && chon !== t) { chon.classList.remove('__chon'); chon.removeAttribute('contenteditable') }
    chon = t; bao()
    if (!t) return
    t.classList.add('__chon')
    if (t.isContentEditable) return
    e.preventDefault()
    const [dx, dy] = lech(t); keo = { x: e.clientX, y: e.clientY, dx, dy, t }
  })
  document.addEventListener('pointermove', e => { if (keo) keo.t.style.translate = (keo.dx + e.clientX - keo.x) + 'px ' + (keo.dy + e.clientY - keo.y) + 'px' })
  document.addEventListener('pointerup', () => { keo = null })
  document.addEventListener('dblclick', e => { const t = e.target.closest('[data-sua]'); if (!t) return; t.contentEditable = 'true'; t.focus() })
  addEventListener('message', ({ data: m }) => {
    if (m.lay) {
      if (chon) { chon.classList.remove('__chon'); chon.removeAttribute('contenteditable') }
      st.remove()
      const h = document.documentElement.outerHTML
      document.head.appendChild(st); if (chon) chon.classList.add('__chon')
      return parent.postMessage({ html: h }, '*')
    }
    if (!chon) return
    if (m.co) { chon.style.fontSize = (parseFloat(getComputedStyle(chon).fontSize) * m.co).toFixed(1) + 'px'; bao() }
    if (m.mau) { const s = getSelection(); if (chon.isContentEditable && s && !s.isCollapsed) document.execCommand('foreColor', false, m.mau); else chon.style.color = m.mau }
    if (m.ve0) chon.style.translate = ''
    if (m.anh && chon.dataset.anh) chon.src = m.anh
  })
})()`

const TRANG = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Sửa thiết kế KOI</title><style>
:root{--ink:#221F20;--s:#2B2728;--beige:#E2D2B4;--e:#DC6E2D;--brown:#7D3F0F}
*{box-sizing:border-box}body{margin:0;background:var(--ink);color:#fff;font:15px/1.5 system-ui,sans-serif;display:flex;height:100dvh}
aside{width:300px;flex:none;padding:20px;background:var(--s);overflow:auto;display:flex;flex-direction:column;gap:14px}
main{flex:1;display:grid;place-items:center;overflow:hidden;padding:16px}
#vo{overflow:hidden;box-shadow:0 10px 30px rgba(0,0,0,.35);flex:none}#khung{border:0;transform-origin:0 0;background:#fff;display:block}
h1{font-size:17px;margin:0}p{margin:0;color:rgba(226,210,180,.7);font-size:13px}
button,label.nut{min-height:40px;border-radius:10px;border:1px solid rgba(226,210,180,.25);background:transparent;color:var(--beige);font:inherit;cursor:pointer;padding:0 12px;display:inline-grid;place-items:center}
button.chinh{background:var(--brown);border-color:var(--brown);color:#fff;font-weight:700}
.hang{display:flex;gap:8px;flex-wrap:wrap}.hang>*{flex:1}
.mau{width:36px;height:36px;flex:none;border-radius:50%;padding:0}
#log{white-space:pre-wrap;font-size:12px;color:var(--beige)}
@media(max-width:800px){body{flex-direction:column-reverse;height:auto}aside{width:100%}main{flex:none;height:62dvh}}
</style></head><body>
<aside>
  <h1>Sửa thiết kế</h1>
  <p>Bấm vào chữ / ảnh để chọn. Bấm đúp vào chữ để gõ sửa, bôi đen rồi bấm màu để tô một đoạn. Kéo để dời chỗ.</p>
  <p id="dang">Chưa chọn gì</p>
  <div class="hang"><button onclick="gui({co:.92})">Chữ nhỏ hơn</button><button onclick="gui({co:1.08})">Chữ to hơn</button></div>
  <div class="hang" style="flex:none">
    <button class="mau" style="background:#221F20" onclick="gui({mau:'#221F20'})" title="Đen KOI"></button>
    <button class="mau" style="background:#FFFFFF" onclick="gui({mau:'#FFFFFF'})" title="Trắng"></button>
    <button class="mau" style="background:#F6F1E8" onclick="gui({mau:'#F6F1E8'})" title="Giấy"></button>
    <button class="mau" style="background:#E2D2B4" onclick="gui({mau:'#E2D2B4'})" title="Beige"></button>
    <button class="mau" style="background:#7D3F0F" onclick="gui({mau:'#7D3F0F'})" title="Nâu đất"></button>
    <button class="mau" style="background:#DC6E2D" onclick="gui({mau:'#DC6E2D'})" title="Cam nhấn"></button>
  </div>
  <button onclick="gui({ve0:1})">Về chỗ cũ</button>
  <label class="nut">Đổi ảnh đang chọn<input type="file" accept="image/*" hidden onchange="doiAnh(this)"></label>
  <div class="hang"><button onclick="luu(0)">Lưu + xem</button><button class="chinh" onclick="luu(1)">Xuất file</button></div>
  <div id="log"></div>
</aside>
<main><div id="vo"><iframe id="khung" src="/tk/${FILE}"></iframe></div></main>
<script>
const k = document.getElementById('khung'), log = document.getElementById('log')
let W = 1080, H = 1350
const vo = document.getElementById('vo')
const vua = () => { const m = vo.parentElement; const s = Math.min((m.clientWidth - 32) / W, (m.clientHeight - 32) / H, 1); k.style.width = W + 'px'; k.style.height = H + 'px'; k.style.transform = 'scale(' + s + ')'; vo.style.width = W * s + 'px'; vo.style.height = H * s + 'px' }
k.onload = () => { const kh = k.contentDocument.querySelector('meta[name=kho]')?.content; if (kh) [W, H] = kh.split('x').map(Number); vua() }
addEventListener('resize', vua)
const gui = m => k.contentWindow.postMessage(m, '*')
addEventListener('message', async ({ data: d }) => {
  if ('chon' in d) document.getElementById('dang').textContent = d.chon ? (d.chon.loai === 'chu' ? 'Chữ: ' + d.chon.ten + ' · cỡ ' + Math.round(d.chon.co) + 'px' : 'Ảnh: ' + d.chon.ten) : 'Chưa chọn gì'
  if (d.html) { log.textContent = 'Đang dựng...'; const r = await fetch('/luu' + (window.__xuat ? '?xuat=1' : ''), { method: 'POST', body: d.html }); log.textContent = await r.text(); k.src = k.src }
})
const luu = x => { window.__xuat = x; gui({ lay: 1 }) }
async function doiAnh(i) { const f = i.files[0]; if (!f) return; const r = await fetch('/anh?ten=' + encodeURIComponent(f.name), { method: 'POST', body: f }); const { ten } = await r.json(); gui({ anh: ten }); i.value = '' }
</script></body></html>`
