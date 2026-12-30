# Astral Spire — Dark Fantasy Party Auto-Battler RPG

เกมมือถือแนว **Party Auto-Battler RPG** สไตล์ **Dark Fantasy เวทมนตร์เข้มขลัง** เล่นในแนว **Landscape (แนวนอน)** พร้อมระบบจัดทีม 4 ฮีโร่ อัปเกรดเลเวล เลื่อนดาว สะสมวัตถุโบราณ (Relic) และตะลุยหอคอยต้องคำสาป!

## ลิงก์ออกแบบและทรัพยากร
- **ปกเกม (Canva)**: https://www.canva.com/d/tApUAOF5Ee97U-p
- **UI & Design Tokens (Figma)**: https://www.figma.com/design/hjsYQBoqTgdojet81i9CzG

## ฟีเจอร์เด่น
- **4 ฮีโร่เฉพาะสาย**:
  - `VAELOR` (แทงก์) — *Aegis Bastion*: สร้างโล่ป้องกันทั้งทีม
  - `KAEL` (นักฆ่า) — *Void Execution*: พุ่งฟันคริติคอล 3 จังหวะใส่ศัตรู HP ต่ำสุด
  - `LYRA` (จอมเวท) — *Starfall Cataclysm*: ฝนดาวตกโจมตีศัตรูทั้งสนาม
  - `SERAPHINE` (นักบวช) — *Sanctum Grace*: ฮีลทั้งทีม + บัฟ ATK
- **จัดทัพ & อัปเกรด**: สลับตำแหน่งแถวหน้า–หลัง อัปเลเวลด้วย Gold เลื่อนดาวด้วย Shards และสวมใส่ Relic
- **ระบบ Auto-Battle แบบ Real-Time**: โหมด `AUTO` และ `1x / 2x` กดสกิลอัลติเมทด้วยมือได้ พร้อมเสียงเอฟเฟกต์ Web Audio API (เล่นได้แบบออฟไลน์ 100%)
- **หอคอย 8 ชั้น + Endless Mode**: เนื้อเรื่องเปิดฉาก บอส *Astral Herald* และบอสใหญ่ *Astral Sovereign*
- **ล็อกหน้าจอแนวนอน (Android APK)**: ตั้งค่า `sensorLandscape` และ Immersive Fullscreen ใน `AndroidManifest.xml`

## ดาวน์โหลดไฟล์ APK จาก GitHub
1. ไปที่แท็บ **Actions** บน GitHub repository นี้
2. เลือกรันล่าสุดของ workflow **Build Android APK (Astral Spire)**
3. เลื่อนลงไปที่ส่วน **Artifacts** แล้วดาวน์โหลด **`AstralSpire-APK`** (จะได้ไฟล์ `AstralSpire-debug.apk`)
4. ติดตั้งบนมือถือ Android และเปิดเล่นแบบแนวนอนได้ทันที!

## รันบนเครื่อง (Local Dev)
```bash
npm install
npm run dev
```
