# NURUL AR BAG

เว็บไซต์แคตตาล็อกเดโมสำหรับ บริษัท นูรุล อา แบ็ก จำกัด สร้างด้วย Next.js, Tailwind CSS และ static export สำหรับ Cloudflare Workers

## เริ่มต้นใช้งาน

```bash
npm install
npm run dev
```

ตรวจสอบ production build:

```bash
npm run lint
npm run build
npx wrangler deploy --dry-run
```

สินค้าจริง 60 รายการถูกเก็บข้อมูลไว้ใน `lib/products.ts` และดาวน์โหลดภาพสินค้าไว้ใน `public/images/products` พร้อมลิงก์อ้างอิงจาก Central Online ชื่อสินค้าอ้างอิงจากรายการจริง ส่วนราคาที่แสดงบนเว็บไซต์เป็นราคาเดโมช่วง 100 ถึง 1,000 บาท

## Cloudflare Workers

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Static assets: `./out` ตาม `wrangler.toml`
- Environment variable: `NEXT_PUBLIC_SITE_URL=https://your-domain.example`

เว็บไซต์นี้เป็น one-page catalog ไม่มีตะกร้าสินค้าและไม่มีการชำระเงินออนไลน์ ปุ่มสอบถามจะเปิดอีเมลหรือโทรหาร้านโดยตรง
