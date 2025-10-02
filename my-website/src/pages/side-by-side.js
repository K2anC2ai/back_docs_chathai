import React, { useState } from 'react';
import Layout from '@theme/Layout';
import clsx from 'clsx';
import styles from './side-by-side.module.css';

const comparisonSteps = [
  {
    step: 1,
    title: 'การเตรียม Test Case',
    chathai: {
      title: 'Chathai Framework',
      description: 'สร้าง test case ใน Excel',
      time: '2-3 นาที',
      difficulty: 'ง่าย',
      steps: [
        'เปิด Excel template',
        'กรอกข้อมูล test case',
        'บันทึกไฟล์',
        'เสร็จ!'
      ],
      code: null
    },
    cypressStudio: {
      title: 'Cypress Studio',
      description: 'Record test steps',
      time: '10-15 นาที',
      difficulty: 'ปานกลาง',
      steps: [
        'เปิด Cypress Studio',
        'Record test steps',
        'แก้ไข selector ที่ไม่ถูกต้อง',
        'เพิ่ม assertions',
        'Debug และแก้ไข',
        'เสร็จ!'
      ],
      code: null
    }
  },
  {
    step: 2,
    title: 'Data-Driven Testing',
    chathai: {
      title: 'Chathai Framework',
      description: 'ใช้ข้อมูลหลายชุดใน Excel',
      time: '1 นาที',
      difficulty: 'ง่าย',
      steps: [
        'เพิ่มข้อมูลใน Excel',
        'Generate script',
        'เสร็จ!'
      ],
      code: `// Excel Template
TestScenario | Test Case | Command | Value
Login DDT    | User Login| visit   | /login
Login DDT    | User Login| type    | {{username}}
Login DDT    | User Login| type    | {{password}}`
    },
    cypressStudio: {
      title: 'Cypress Studio',
      description: 'ต้องเขียนโค้ดจัดการข้อมูล',
      time: '30-45 นาที',
      difficulty: 'ยาก',
      steps: [
        'สร้างไฟล์ข้อมูล',
        'เขียนโค้ดอ่านข้อมูล',
        'เขียน loop สำหรับข้อมูล',
        'Debug และแก้ไข',
        'เสร็จ!'
      ],
      code: `// JavaScript Code
const testData = [
  { username: 'user1', password: 'pass1' },
  { username: 'user2', password: 'pass2' }
];

testData.forEach(({ username, password }) => {
  it('Login test', () => {
    cy.visit('/login');
    cy.get('#username').type(username);
    cy.get('#password').type(password);
    cy.get('#submit').click();
  });
});`
    }
  },
  {
    step: 3,
    title: 'iFrame + OTP Testing',
    chathai: {
      title: 'Chathai Framework',
      description: 'จัดการ iFrame และ OTP ได้ง่าย',
      time: '3-5 นาที',
      difficulty: 'ง่าย',
      steps: [
        'เพิ่ม command สำหรับ iFrame',
        'เพิ่ม OTP handling',
        'Generate script',
        'เสร็จ!'
      ],
      code: `// Excel Template
TestScenario | Command | Value
Payment      | visit   | /checkout
Payment      | get     | iframe[name="payment"]
Payment      | type    | 123456
Payment      | click   | #submit`
    },
    cypressStudio: {
      title: 'Cypress Studio',
      description: 'iFrame และ OTP ซับซ้อน',
      time: '1-2 ชั่วโมง',
      difficulty: 'ยากมาก',
      steps: [
        'Record basic steps',
        'เขียนโค้ดจัดการ iFrame',
        'เขียนโค้ดจัดการ OTP',
        'Debug iFrame switching',
        'Debug OTP handling',
        'เสร็จ!'
      ],
      code: `// JavaScript Code
it('Payment with OTP', () => {
  cy.visit('/checkout');
  
  // Handle iframe
  cy.get('iframe[name="payment"]')
    .its('0.contentDocument.body')
    .should('not.be.empty')
    .then(cy.wrap)
    .find('#otp-input')
    .type('123456');
    
  cy.get('#submit').click();
});`
    }
  },
  {
    step: 4,
    title: 'Multi-language Testing',
    chathai: {
      title: 'Chathai Framework',
      description: 'ทดสอบหลายภาษาในไฟล์เดียว',
      time: '5 นาที',
      difficulty: 'ง่าย',
      steps: [
        'เพิ่มข้อมูลหลายภาษาใน Excel',
        'Generate script',
        'เสร็จ!'
      ],
      code: `// Excel Template
TestScenario | Test Case | Command | Value
Multi-lang   | TH Test   | visit   | /th/login
Multi-lang   | EN Test   | visit   | /en/login
Multi-lang   | DE Test   | visit   | /de/login`
    },
    cypressStudio: {
      title: 'Cypress Studio',
      description: 'ต้องสร้าง test แยก',
      time: '2-3 ชั่วโมง',
      difficulty: 'ยาก',
      steps: [
        'Record test สำหรับภาษาไทย',
        'Record test สำหรับภาษาอังกฤษ',
        'Record test สำหรับภาษาเยอรมัน',
        'เขียนโค้ดจัดการ language switching',
        'Debug และแก้ไข',
        'เสร็จ!'
      ],
      code: `// JavaScript Code
const languages = ['th', 'en', 'de'];

languages.forEach(lang => {
  it(\`Login test - \${lang}\`, () => {
    cy.visit(\`/\${lang}/login\`);
    cy.get('#username').type('user');
    cy.get('#password').type('pass');
    cy.get('#submit').click();
  });
});`
    }
  }
];

export default function SideBySideComparison() {
  const [currentStep, setCurrentStep] = useState(0);
  const [showCode, setShowCode] = useState(false);

  const currentComparison = comparisonSteps[currentStep];

  return (
    <Layout title="Side-by-Side Comparison" description="เปรียบเทียบ Chathai Framework กับ Cypress Studio แบบ side-by-side">
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>Side-by-Side Comparison</h1>
          <p className={styles.subtitle}>
            เปรียบเทียบ Chathai Framework กับ Cypress Studio ในสถานการณ์จริง
          </p>
        </header>

        <div className={styles.stepNavigation}>
          {comparisonSteps.map((step, index) => (
            <button
              key={index}
              className={clsx(styles.stepButton, currentStep === index && styles.activeStep)}
              onClick={() => setCurrentStep(index)}
            >
              <div className={styles.stepNumber}>{step.step}</div>
              <div className={styles.stepTitle}>{step.title}</div>
            </button>
          ))}
        </div>

        <div className={styles.comparisonContainer}>
          <div className={styles.chathaiSide}>
            <div className={styles.sideHeader}>
              <h2>🏆 Chathai Framework</h2>
              <div className={styles.difficultyBadge}>
                ความยาก: {currentComparison.chathai.difficulty}
              </div>
            </div>
            
            <div className={styles.description}>
              {currentComparison.chathai.description}
            </div>
            
            <div className={styles.timeInfo}>
              <span className={styles.timeLabel}>เวลา:</span>
              <span className={styles.timeValue}>{currentComparison.chathai.time}</span>
            </div>
            
            <div className={styles.stepsList}>
              <h4>ขั้นตอน:</h4>
              <ol>
                {currentComparison.chathai.steps.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ol>
            </div>
            
            {currentComparison.chathai.code && (
              <div className={styles.codeSection}>
                <button 
                  className={styles.codeToggle}
                  onClick={() => setShowCode(!showCode)}
                >
                  {showCode ? 'ซ่อน' : 'แสดง'} Code
                </button>
                {showCode && (
                  <div className={styles.codeBlock}>
                    <pre>{currentComparison.chathai.code}</pre>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className={styles.cypressSide}>
            <div className={styles.sideHeader}>
              <h2>⚠️ Cypress Studio</h2>
              <div className={styles.difficultyBadge}>
                ความยาก: {currentComparison.cypressStudio.difficulty}
              </div>
            </div>
            
            <div className={styles.description}>
              {currentComparison.cypressStudio.description}
            </div>
            
            <div className={styles.timeInfo}>
              <span className={styles.timeLabel}>เวลา:</span>
              <span className={styles.timeValue}>{currentComparison.cypressStudio.time}</span>
            </div>
            
            <div className={styles.stepsList}>
              <h4>ขั้นตอน:</h4>
              <ol>
                {currentComparison.cypressStudio.steps.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ol>
            </div>
            
            {currentComparison.cypressStudio.code && (
              <div className={styles.codeSection}>
                <button 
                  className={styles.codeToggle}
                  onClick={() => setShowCode(!showCode)}
                >
                  {showCode ? 'ซ่อน' : 'แสดง'} Code
                </button>
                {showCode && (
                  <div className={styles.codeBlock}>
                    <pre>{currentComparison.cypressStudio.code}</pre>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <div className={styles.summary}>
          <h2>สรุปการเปรียบเทียบ</h2>
          <div className={styles.summaryGrid}>
            <div className={styles.chathaiSummary}>
              <h3>Chathai Framework</h3>
              <div className={styles.summaryStats}>
                <div className={styles.statItem}>
                  <span className={styles.statLabel}>เวลารวม:</span>
                  <span className={styles.statValue}>10-15 นาที</span>
                </div>
                <div className={styles.statItem}>
                  <span className={styles.statLabel}>ความยาก:</span>
                  <span className={styles.statValue}>ง่าย</span>
                </div>
                <div className={styles.statItem}>
                  <span className={styles.statLabel}>ต้องเขียนโค้ด:</span>
                  <span className={styles.statValue}>ไม่ต้อง</span>
                </div>
                <div className={styles.statItem}>
                  <span className={styles.statLabel}>เหมาะกับ:</span>
                  <span className={styles.statValue}>ทุกคน</span>
                </div>
              </div>
            </div>
            
            <div className={styles.cypressSummary}>
              <h3>Cypress Studio</h3>
              <div className={styles.summaryStats}>
                <div className={styles.statItem}>
                  <span className={styles.statLabel}>เวลารวม:</span>
                  <span className={styles.statValue}>4-6 ชั่วโมง</span>
                </div>
                <div className={styles.statItem}>
                  <span className={styles.statLabel}>ความยาก:</span>
                  <span className={styles.statValue}>ยาก</span>
                </div>
                <div className={styles.statItem}>
                  <span className={styles.statLabel}>ต้องเขียนโค้ด:</span>
                  <span className={styles.statValue}>ต้องเขียน</span>
                </div>
                <div className={styles.statItem}>
                  <span className={styles.statLabel}>เหมาะกับ:</span>
                  <span className={styles.statValue}>Developer</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

