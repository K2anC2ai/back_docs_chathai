# Advanced Guide

## Batch Mode

Chathai รองรับการ generate หลายไฟล์ Excel ในโฟลเดอร์เดียว

```bash
npx chathai generate ./xlsxtemplate ./output
```
จะ generate ทุกไฟล์ `.xlsx` ในโฟลเดอร์ที่กำหนด

---

## Custom Workflow

- ตั้งค่า default template/output directory ด้วยคำสั่ง `--template-dir` และ `--output-dir`
- Integrate กับ GitHub Actions, GitLab CI, Jenkins ได้  
  ตัวอย่าง workflow:
  ```yaml
  - name: Generate Cypress tests
    run: npx chathai generate ./xlsxtemplate ./cypress/e2e
  - name: Run Cypress
    run: npx cypress run
  ```
- สามารถ extend template ได้ตามต้องการ

---

## Troubleshooting

- **Error: Template format ไม่ถูกต้อง**  
  → ตรวจสอบคอลัมน์ใน Excel ว่าครบถ้วนหรือไม่
- **Error: ไม่พบไฟล์ Excel**  
  → ตรวจสอบ path และชื่อไฟล์
- **Error: สร้างไฟล์ไม่สำเร็จ**  
  → ตรวจสอบ permission ของโฟลเดอร์ output
- **ติดต่อ support:**  
  - เปิด issue ที่ GitHub repository
  - หรือดู FAQ ในเอกสารนี้