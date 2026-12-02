// Dựng 1 thiết kế HTML ra PNG (+ PDF in nếu có meta "in").
// node dung.mjs <thiet-ke.html> [ảnh ra.png]
// Trong <head> của thiết kế:
//   <meta name="kho" content="1080x1350">   khổ tính bằng px CSS (bắt buộc)
//   <meta name="in" content="3">            nhân độ nét khi xuất (in ấn), mặc định 1; có meta này thì xuất thêm PDF đúng khổ
import { chromium } from 'playwright'
import { pathToFileURL } from 'node:url'
import path from 'node:path'

const vao = path.resolve(process.argv[2])
const ra = process.argv[3] ? path.resolve(process.argv[3]) : vao.replace(/\.html$/, '.png')
const b = await chromium.launch()
const thu = await b.newPage()
await thu.goto(pathToFileURL(vao).href)
const meta = await thu.evaluate(() => ({
  kho: document.querySelector('meta[name=kho]')?.content,
  in: document.querySelector('meta[name=in]')?.content,
}))
if (!meta.kho) throw new Error('Thiếu <meta name="kho" content="RỘNGxCAO">')
const [w, h] = meta.kho.split('x').map(Number)
const scale = Number(meta.in || 1)
await thu.close()

const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale })
await p.goto(pathToFileURL(vao).href)
await p.evaluate(() => document.fonts.ready)
await p.waitForLoadState('networkidle')
// chữ tràn ngang hoặc lọt ra ngoài khổ = lỗi hay gặp nhất khi đổi nội dung: báo để sửa trước khi giao
// (không so chiều cao: dấu tiếng Việt nhô khỏi dòng làm scrollHeight lớn hơn dù không lỗi)
const tran = await p.evaluate(([w, h]) => [...document.querySelectorAll('[data-sua]')]
  .filter(e => { const r = e.getBoundingClientRect(); return e.scrollWidth > e.clientWidth + 1 || r.left < 0 || r.top < 0 || r.right > w || r.bottom > h })
  .map(e => e.dataset.sua), [w, h])
await p.screenshot({ path: ra, clip: { x: 0, y: 0, width: w, height: h } })
console.log('PNG', ra, `${w * scale}x${h * scale}`)
if (meta.in) {
  const pdf = ra.replace(/\.png$/, '.pdf')
  await p.pdf({ path: pdf, width: `${w}px`, height: `${h}px`, printBackground: true, pageRanges: '1' })
  console.log('PDF', pdf)
}
if (tran.length) console.log('CẢNH BÁO chữ tràn khung:', tran.join(', '))
await b.close()
