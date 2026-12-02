// Tìm + tải ảnh club thật KOI (kho Drive, ~4.500 ảnh) khổ 2400px.
// node anh-club.mjs "<từ khoá, vd sunny boxing>" [số ảnh=6] [thư mục ra]
// Không ghi thư mục ra = chỉ liệt kê. Từ khoá khớp tên thư mục club + tên file, không phân biệt hoa thường / dấu.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const KHO = path.join(path.dirname(fileURLToPath(import.meta.url)), 'data', 'anh-club.json')
const boDau = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd')
const tu = boDau(process.argv[2] || '').split(/\s+/).filter(Boolean)
const n = Number(process.argv[3] || 6)
const ra = process.argv[4]
const anh = JSON.parse(fs.readFileSync(KHO, 'utf8')).filter(x => tu.every(t => boDau(x.p + ' ' + x.n).includes(t)))
console.log(`${anh.length} ảnh khớp "${process.argv[2] || ''}"`)
// rải đều trong danh sách để không lấy mấy tấm liền nhau cùng một buổi chụp
const buoc = Math.max(1, Math.floor(anh.length / n))
for (const x of anh.filter((_, i) => i % buoc === 0).slice(0, n)) {
  if (!ra) { console.log(x.p, x.n, x.id); continue }
  fs.mkdirSync(ra, { recursive: true })
  const dich = path.join(ra, x.id + '.jpg')
  if (!fs.existsSync(dich)) {
    const r = await fetch(`https://drive.google.com/thumbnail?id=${x.id}&sz=w2400`)
    if (!r.ok || !(r.headers.get('content-type') || '').startsWith('image/')) { console.log('Không tải được', x.n); continue }
    fs.writeFileSync(dich, Buffer.from(await r.arrayBuffer()))
  }
  console.log(dich, '·', x.p, x.n)
}
