# CLI Reference

Chathai CLI มีคำสั่งหลักดังนี้

---

## ติดตั้ง UI

```bash
npx chathai install-ui
```
ติดตั้ง Chathai UI (Electron App)  
หลังติดตั้งสามารถเปิดด้วย `npx chathai open-ui`

---

## เปิด UI

```bash
npx chathai open-ui
```
เปิด Chathai UI ที่ติดตั้งไว้

---

## สร้าง Cypress Test Script

```bash
npx chathai generate [excelPath] [outputDir]
```
สร้าง Cypress test script จาก Excel หรือ template folder  
ตัวอย่าง:
```bash
npx chathai generate ./xlsxtemplate/chathai-templateV.1.0.0.xlsx ./cypress/e2e
```
- `[excelPath]` : ไฟล์ Excel หรือโฟลเดอร์ template
- `[outputDir]` : โฟลเดอร์สำหรับไฟล์ที่สร้าง

---

## กำหนดโฟลเดอร์ output

```bash
npx chathai --output-dir [directory]
```
ตั้งค่าโฟลเดอร์ output สำหรับไฟล์ที่ generate

---

## ตรวจสอบโครงสร้าง Excel

```bash
npx chathai --validate [excelPath]
```
ตรวจสอบว่าไฟล์ Excel มีคอลัมน์ที่จำเป็นครบหรือไม่

---

## สร้าง Excel Template ใหม่

```bash
npx chathai --create-template [templateName.xlsx]
```
สร้าง template Excel ใหม่ในโฟลเดอร์ `xlsxtemplate/`

---

## แสดงรายการ template

```bash
npx chathai --list-templates
```
แสดงรายชื่อ template Excel ที่มีในโฟลเดอร์

---

## กำหนดโฟลเดอร์ template

```bash
npx chathai --template-dir [directory]
```
ตั้งค่าโฟลเดอร์ template เริ่มต้น

---

## สร้าง HTML Test Report

```bash
npx chathai export-report
```
สร้างรายงานผลการทดสอบในรูปแบบ HTML

---

## แสดงเวอร์ชัน

```bash
npx chathai --version
```
หรือ
```bash
npx chathai -v
```

---

## แสดงคู่มือ CLI

```bash
npx chathai --help
```
หรือ
```bash
npx chathai -h
```