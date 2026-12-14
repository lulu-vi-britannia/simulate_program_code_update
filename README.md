# Simulate Program Code Update

Repository จำลองขั้นตอนการอัปเดตโค้ดโปรแกรมโดยแยกการทำงานตาม Branch ดังนี้

## Branch Structure

- `master` — Branch หลักที่รวมโค้ดจากการ Merge ของ `frontend` และ `backend`
- `frontend` — เก็บไฟล์ส่วนหน้าเว็บ (`frontend/index.html`, `frontend/style.css`)
- `backend` — เก็บไฟล์ส่วนประมวลผลฝั่งเซิร์ฟเวอร์ (`backend/server.js`, `backend/updater.js`)

## Workflow

```text
master (init)
  ├── frontend (HTML + CSS)
  └── backend  (JavaScript / Node.js)
        └── merged back into master
```
