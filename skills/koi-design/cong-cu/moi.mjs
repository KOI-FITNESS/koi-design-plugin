// Tạo thư mục 1 hướng thiết kế từ mẫu, gắn đúng đường dẫn tới font / logo / css của plugin trên máy này.
// node moi.mjs <thư mục hướng> [mẫu=poster-anh]
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const CC = path.dirname(fileURLToPath(import.meta.url))
const dir = path.resolve(process.argv[2])
const mau = process.argv[3] || 'poster-anh'
fs.mkdirSync(dir, { recursive: true })
const h = fs.readFileSync(path.join(CC, 'mau', mau + '.html'), 'utf8').replaceAll('{{CC}}', pathToFileURL(CC).href)
fs.writeFileSync(path.join(dir, 'thiet-ke.html'), h)
console.log(path.join(dir, 'thiet-ke.html'))
