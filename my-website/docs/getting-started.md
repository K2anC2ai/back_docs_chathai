# Getting Started

## 1. ติดตั้ง Chathai

ติดตั้งผ่าน npm:
```bash
npm install chathai --save-dev
```
หรือใช้ npx ได้ทันทีโดยไม่ต้องติดตั้ง:
```bash
npx chathai --help
```

---

## 2. เปิด Chathai UI (สำหรับคนไม่ถนัด command line)

```bash
npx chathai install-ui
npx chathai open-ui
```
Chathai UI จะช่วยให้คุณสร้างและแก้ไข test case ใน Excel ได้ง่ายขึ้น

---

## 3. โครงสร้างไฟล์ Excel Template

Chathai ใช้ไฟล์ Excel (.xlsx) เป็นตัวกำหนด test case  
**ตัวอย่างโครงสร้างคอลัมน์ที่จำเป็น:**

| TestScenario(des) | Test case(IT) | Describe | only | hook | command | value/target | chaining? |
|-------------------|---------------|----------|------|------|---------|--------------|-----------|
| Simple Todo App   | Loads the app and adds a todo | เข้าเว็บก่อนทุกเทสใน form test |      |      | visit   | http://localhost:3000 |           |
| Simple Todo App   | Loads the app and adds a todo | เข้าเว็บก่อนทุกเทสใน form test |      |      | get     | input[name="task"]    |           |
| Simple Todo App   | Loads the app and adds a todo | เข้าเว็บก่อนทุกเทสใน form test | skip |      | type    | Learn Cypress         |           |
| Simple Todo App   | Loads the app and adds a todo | เข้าเว็บก่อนทุกเทสใน form test |      | before | get    | button[type="submit"] |           |
| Simple Todo App   | Loads the app and adds a todo | เข้าเว็บก่อนทุกเทสใน form test |      |      | click   |                      |           |
| Simple Todo App   | Loads the app and adds a todo | เข้าเว็บก่อนทุกเทสใน form test |      |      | contains| Learn Cypress         |           |

### คำอธิบายแต่ละคอลัมน์

- **TestScenario(des):** ชื่อกลุ่ม test (describe)
- **Test case(IT):** ชื่อ test case (it)
- **Describe:** คำอธิบายกลุ่ม test (optional)
- **only:** ใช้กับ Cypress.only (optional)
- **hook:** ระบุ hook เช่น before, beforeEach (optional)
- **command:** คำสั่ง Cypress เช่น visit, get, type, click, contains
- **value/target:** ค่า/target ของคำสั่ง เช่น URL, selector, ข้อความ
- **chaining?:** ใช้ chain command หรือไม่ (optional)

---

## 4. ตัวอย่าง test case ที่สมบูรณ์

| TestScenario(des) | Test case(IT) | Describe | only | hook | command | value/target | chaining? |
|-------------------|---------------|----------|------|------|---------|--------------|-----------|
| Login             | User Login    | ทดสอบล็อกอิน |      | before | visit   | /login       |           |
| Login             | User Login    | ทดสอบล็อกอิน |      |        | get     | #username    |           |
| Login             | User Login    | ทดสอบล็อกอิน |      |        | type    | user1        | YES       |
| Login             | User Login    | ทดสอบล็อกอิน |      |        | get     | #password    |           |
| Login             | User Login    | ทดสอบล็อกอิน |      |        | type    | pass123      | YES       |
| Login             | User Login    | ทดสอบล็อกอิน |      |        | click   | #submit      | YES       |
| Login             | User Login    | ทดสอบล็อกอิน |      |        | should  | url,/home    | YES       |

---

## 5. ขั้นตอนการใช้งาน

1. สร้าง test case ใน Excel ตามตัวอย่าง
2. Generate Cypress script:
   ```bash
   npx chathai generate ./xlsxtemplate/chathai-templateV.1.0.0.xlsx ./cypress/e2e
   ```
3. รัน Cypress:
   ```bash
   npx cypress open
   ```
4. สร้างรายงานผล:
   ```bash
   npx chathai export-report
   ```

---

## 6. ข้อควรรู้

- สร้าง template ใหม่ได้ด้วย  
  ```bash
  npx chathai --create-template my-template.xlsx
  ```
- ตรวจสอบ template ด้วย  
  ```bash
  npx chathai --validate my-template.xlsx
  ```
- ดูคำสั่งทั้งหมดที่ [CLI Reference](cli-reference.md)

---

## 7. ไม่ต้องมีพื้นฐาน Cypress ก็ใช้ได้

- ไม่ต้องเขียน JavaScript
- ไม่ต้องรู้ syntax Cypress
- แค่เตรียม test case ใน Excel ตามตัวอย่าง
- ใช้คำสั่งง่ายๆ ผ่าน CLI หรือ UI