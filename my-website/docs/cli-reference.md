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

---

## กำหนดโฟลเดอร์ output

```bash
npx chathai --output-dir [directory]
```

---

## ตรวจสอบโครงสร้าง Excel

```bash
npx chathai --validate [excelPath]
```

---

## สร้าง Excel Template ใหม่

```bash
npx chathai --create-template [templateName.xlsx]
```

---

## แสดงรายการ template

```bash
npx chathai --list-templates
```

---

## กำหนดโฟลเดอร์ template

```bash
npx chathai --template-dir [directory]
```

---

## สร้าง HTML Test Report

```bash
npx chathai export-report
```

---

## แสดงเวอร์ชัน

```bash
npx chathai --version
```

---

## แสดงคู่มือ CLI

```bash
npx chathai --help
```