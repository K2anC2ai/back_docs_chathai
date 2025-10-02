# Tutorial: สร้าง Automated Test ด้วย Chathai (Step-by-step)

## 1. ดาวน์โหลดหรือเปิด Playground

- [Demo Web: Simple Todo App](http://localhost:3000/demo-todo-result)  
  (หรือใช้เว็บที่คุณต้องการทดสอบ)

## 2. สร้างไฟล์ Excel Template

ดาวน์โหลด [template ตัวอย่าง](../chathai-framework/Chathai_OnDev/xlsxtemplate/chathai-templateV.1.0.0.xlsx)  
หรือสร้างใหม่ตามตัวอย่างนี้:

| TestScenario(des)   | Test case(IT)                  | Describe                   | only | hook   | command | value/target           |
|---------------------|-------------------------------|----------------------------|------|--------|---------|------------------------|
| Simple Todo App     | Loads the app and adds a todo | เข้าเว็บก่อนทุกเทสใน form test |      |        | visit   | http://localhost:3000  |
| Simple Todo App     | Loads the app and adds a todo | เข้าเว็บก่อนทุกเทสใน form test |      |        | get     | input[name="task"]     |
| Simple Todo App     | Loads the app and adds a todo | เข้าเว็บก่อนทุกเทสใน form test | skip |        | type    | Learn Cypress          |
| Simple Todo App     | Loads the app and adds a todo | เข้าเว็บก่อนทุกเทสใน form test |      | before | get     | button[type="submit"]  |
| Simple Todo App     | Loads the app and adds a todo | เข้าเว็บก่อนทุกเทสใน form test |      |        | click   |                        |
| Simple Todo App     | Loads the app and adds a todo | เข้าเว็บก่อนทุกเทสใน form test |      |        | contains| Learn Cypress          |

## 3. Generate Cypress Script

```bash
npx chathai generate ./xlsxtemplate/chathai-templateV.1.0.0.xlsx ./cypress/e2e
```

## 4. เปิด Cypress Playground

```bash
npx cypress open
```
เลือกไฟล์ที่ generate ขึ้นมา แล้วรัน test

## 5. ดูผลลัพธ์

- ดูผลลัพธ์ผ่าน Cypress UI
- สร้าง HTML report ด้วย
  ```bash
  npx chathai export-report
  ```

---

## หมายเหตุ

- สามารถแก้ไข Excel แล้ว generate ใหม่ได้ตลอด
- ลองเปลี่ยน selector หรือเพิ่ม test case ได้ตามใจ

---

## Playground/Online Demo

- หากต้องการ Playground แบบออนไลน์ สามารถใช้ [StackBlitz](https://stackblitz.com/), [GitHub Codespaces](https://github.com/features/codespaces) หรือ [Repl.it](https://replit.com/)  
  โดยเตรียม repo ที่ติดตั้ง Cypress และ Chathai ไว้ให้พร้อม
- ตัวอย่าง repo: [github.com/your-org/chathai-playground](https://github.com/your-org/chathai-playground)

---

## วิดีโอสอน (ถ้ามี)

- [YouTube: สอนใช้ Chathai Framework](#)