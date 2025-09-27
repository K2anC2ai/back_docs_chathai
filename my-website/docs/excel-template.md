# Excel Template Structure

Chathai ใช้ Excel template ในการกำหนด test case  
ดูตัวอย่าง template ได้ที่ `xlsxtemplate/chathai-templateV.1.0.0.xlsx`

**คอลัมน์ที่จำเป็น:**
- TestScenario(des)
- Test case(IT)
- command
- value/target
- (option) hook, chaining?

**ตัวอย่าง:**

| TestScenario(des) | Test case(IT) | command | value/target | hook      | chaining? |
|-------------------|---------------|---------|--------------|-----------|-----------|
| Login             | User Login    | visit   | /login       | before    |           |
| Login             | User Login    | get     | #username    |           |           |
| Login             | User Login    | type    | user1        |           | YES       |
| ...               | ...           | ...     | ...          | ...       | ...       |