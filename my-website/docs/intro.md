---
sidebar_position: 1
---


# Chathai Framework

Chathai Framework คือเครื่องมือช่วยสร้าง Cypress test script อัตโนมัติจาก Excel template  
รองรับทั้ง CLI และ UI เหมาะสำหรับ QA, DevOps, Developer ที่ต้องการ workflow ที่รวดเร็วและยืดหยุ่น

## Features

- Generate Cypress test scripts from Excel files
- Built-in templates for rapid test creation
- Export test reports
- Easy CLI commands for automation
- Extensible and customizable

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Run Chathai CLI:**
   ```bash
   node bin/chathai.js --help
   ```

3. **Generate a test script from Excel:**
   ```bash
   node bin/chathai.js generate --input ./xlsxtemplate/chathai-templateV.1.0.0.xlsx --output ./output
   ```

## Repository

[Chathai_OnDev on GitHub](https://github.com/K2anC2ai/Chathai_OnDev)
