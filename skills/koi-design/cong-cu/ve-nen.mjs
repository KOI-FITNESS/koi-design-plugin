// AI vẽ ảnh NỀN / hình (không chữ) bằng Gemini, dùng khóa RIÊNG của người dùng (biến môi trường GEMINI_API_KEY).
// node ve-nen.mjs prompt.txt out.png [tỉ lệ=4:5] [model=gemini-3-pro-image]
// Tỉ lệ: 1:1 2:3 3:2 3:4 4:3 4:5 5:4 9:16 16:9 21:9. Chữ luôn đặt bằng HTML, không để AI vẽ chữ (sai dấu tiếng Việt).
import fs from 'node:fs'

const KEY = process.env.GEMINI_API_KEY
if (!KEY) { console.log('Chưa có GEMINI_API_KEY: dùng ảnh club thật (anh-club.mjs) hoặc ảnh người dùng gửi.'); process.exit(2) }
const [, , vao, ra, tiLe = '4:5', model = 'gemini-3-pro-image'] = process.argv
const prompt = fs.readFileSync(vao, 'utf8').trim() + '\n\nAbsolutely no text, letters, numbers, logos or watermarks anywhere in the image.'
const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
  method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': KEY },
  body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseModalities: ['IMAGE'], imageConfig: { aspectRatio: tiLe, imageSize: '2K' } } }),
})
const j = await r.json()
const p = j.candidates?.[0]?.content?.parts?.find(x => x.inlineData)
if (!p) { console.log('Gemini không trả ảnh:', JSON.stringify(j).slice(0, 300)); process.exit(1) }
fs.writeFileSync(ra, Buffer.from(p.inlineData.data, 'base64'))
console.log('ok', ra)
