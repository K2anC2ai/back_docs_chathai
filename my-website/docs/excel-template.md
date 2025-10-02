# Excel Template Structure

Chathai ใช้ Excel template ในการกำหนด test case  
ดูตัวอย่าง template ได้ที่ `xlsxtemplate/chathai-templateV.1.0.0.xlsx`

## คำอธิบายแต่ละคอลัมน์

- **TestScenario(des):** ชื่อกลุ่ม test (describe)
- **Test case(IT):** ชื่อ test case (it)
- **command:** คำสั่ง Cypress เช่น visit, get, type, click, contains
- **value/target:** ค่า/target ของคำสั่ง เช่น URL, selector, ข้อความ
- **hook:** ระบุ hook เช่น before, beforeEach (optional)
- **chaining?:** ใช้ chain command หรือไม่ (optional)
- **describe:** คำอธิบายกลุ่ม test (optional)
- **only:** ใช้กับ Cypress.only (optional)

## ตัวอย่าง test case ที่ซับซ้อน

| TestScenario(des) | Test case(IT) | command | value/target | hook      | chaining? | describe | only |
|-------------------|---------------|---------|--------------|-----------|-----------|----------|------|
| Login             | User Login    | visit   | /login       | before    |           | ทดสอบล็อกอิน |      |
| Login             | User Login    | get     | #username    |           |           | ทดสอบล็อกอิน |      |
| Login             | User Login    | type    | user1        |           | YES       | ทดสอบล็อกอิน |      |
| Login             | User Login    | get     | #password    |           |           | ทดสอบล็อกอิน |      |
| Login             | User Login    | type    | pass123      |           | YES       | ทดสอบล็อกอิน |      |
| Login             | User Login    | click   | #submit      |           | YES       | ทดสอบล็อกอิน |      |
| Login             | User Login    | should  | url,/home    |           | YES       | ทดสอบล็อกอิน |      |

## ข้อควรระวัง

- ต้องใช้ไฟล์ .xlsx เท่านั้น
- ห้ามเปลี่ยนชื่อ sheet หลัก
- ห้ามลบคอลัมน์ที่จำเป็น
- หาก template ผิด format ให้ใช้ `npx chathai --validate`