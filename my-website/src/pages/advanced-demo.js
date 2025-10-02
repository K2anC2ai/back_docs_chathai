import React, { useState, useEffect } from 'react';
import Layout from '@theme/Layout';
import clsx from 'clsx';
import styles from './advanced-demo.module.css';

const testScenarios = [
  {
    id: 'ddt',
    title: 'Data-Driven Testing (DDT)',
    description: 'ทดสอบด้วยข้อมูลหลายชุดในครั้งเดียว',
    chathaiApproach: 'ใช้ Excel กำหนดข้อมูลทดสอบ',
    cypressStudioApproach: 'ต้องเขียนโค้ดจัดการข้อมูล',
    complexity: 'Medium'
  },
  {
    id: 'iframe',
    title: 'iFrame + OTP Testing',
    description: 'ทดสอบ 3DS authentication และ payment gateway',
    chathaiApproach: 'จัดการ iFrame และ OTP ได้ง่าย',
    cypressStudioApproach: 'ซับซ้อน ต้องเขียนโค้ดพิเศษ',
    complexity: 'High'
  },
  {
    id: 'multilang',
    title: 'Multi-language Testing',
    description: 'ทดสอบเว็บไซต์หลายภาษา',
    chathaiApproach: 'สร้าง test case หลายภาษาในไฟล์เดียว',
    cypressStudioApproach: 'ต้องสร้าง test แยกสำหรับแต่ละภาษา',
    complexity: 'Medium'
  },
  {
    id: 'websocket',
    title: 'WebSocket + Real-time',
    description: 'ทดสอบ chat, notifications, live updates',
    chathaiApproach: 'รองรับ real-time testing',
    cypressStudioApproach: 'WebSocket ซับซ้อน ต้องเขียนโค้ด',
    complexity: 'Very High'
  }
];

const excelTemplate = {
  headers: ['TestScenario(des)', 'Test case(IT)', 'Describe', 'only', 'hook', 'command', 'value/target', 'chaining?'],
  rows: [
    ['Login DDT', 'Test with multiple users', 'ทดสอบ login หลาย user', '', '', 'visit', '/login', ''],
    ['Login DDT', 'Test with multiple users', 'ทดสอบ login หลาย user', '', '', 'get', '#username', ''],
    ['Login DDT', 'Test with multiple users', 'ทดสอบ login หลาย user', '', '', 'type', '{{username}}', 'YES'],
    ['Login DDT', 'Test with multiple users', 'ทดสอบ login หลาย user', '', '', 'get', '#password', ''],
    ['Login DDT', 'Test with multiple users', 'ทดสอบ login หลาย user', '', '', 'type', '{{password}}', 'YES'],
    ['Login DDT', 'Test with multiple users', 'ทดสอบ login หลาย user', '', '', 'click', '#submit', 'YES'],
    ['Login DDT', 'Test with multiple users', 'ทดสอบ login หลาย user', '', '', 'should', 'url,/dashboard', 'YES']
  ]
};

const testData = [
  { username: 'admin@chathai.dev', password: 'admin123', role: 'Admin' },
  { username: 'user@chathai.dev', password: 'user123', role: 'User' },
  { username: 'guest@chathai.dev', password: 'guest123', role: 'Guest' }
];

export default function AdvancedDemo() {
  const [selectedScenario, setSelectedScenario] = useState('ddt');
  const [showExcel, setShowExcel] = useState(false);
  const [showGeneratedCode, setShowGeneratedCode] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [sandboxUrl, setSandboxUrl] = useState('/ecommerce');

  const currentScenario = testScenarios.find(s => s.id === selectedScenario);

  const generatedCode = `describe('${currentScenario.title}', () => {
  const testData = [
    { username: 'admin@chathai.dev', password: 'admin123' },
    { username: 'user@chathai.dev', password: 'user123' },
    { username: 'guest@chathai.dev', password: 'guest123' }
  ];

  testData.forEach(({ username, password }) => {
    it('Test with multiple users', () => {
      cy.visit('/login');
      cy.get('#username').type(username);
      cy.get('#password').type(password);
      cy.get('#submit').click();
      cy.should('url', '/dashboard');
    });
  });
});`;

  const runDemo = () => {
    setIsRunning(true);
    setCurrentStep(0);
    
    const interval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev >= testData.length) {
          clearInterval(interval);
          setIsRunning(false);
          return 0;
        }
        return prev + 1;
      });
    }, 2000);
  };

  return (
    <Layout title="Advanced Demo - Chathai Framework" description="Demo สถานการณ์ซับซ้อนที่ Chathai Framework ดีกว่า Cypress Studio">
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>Advanced Testing Scenarios</h1>
          <p className={styles.subtitle}>
            สถานการณ์ทดสอบที่ซับซ้อนที่ Chathai Framework ดีกว่า Cypress Studio
          </p>
        </header>

        <div className={styles.scenarioSelector}>
          {testScenarios.map((scenario) => (
            <button
              key={scenario.id}
              className={clsx(styles.scenarioButton, selectedScenario === scenario.id && styles.activeScenario)}
              onClick={() => setSelectedScenario(scenario.id)}
            >
              <div className={styles.scenarioTitle}>{scenario.title}</div>
              <div className={styles.scenarioDescription}>{scenario.description}</div>
              <div className={styles.complexityBadge}>
                ความซับซ้อน: {scenario.complexity}
              </div>
            </button>
          ))}
        </div>

        <div className={styles.demoContent}>
          <div className={styles.comparisonSection}>
            <div className={styles.chathaiSection}>
              <h3>🏆 Chathai Framework</h3>
              <div className={styles.approach}>
                <strong>วิธีการ:</strong> {currentScenario.chathaiApproach}
              </div>
              <div className={styles.benefits}>
                <h4>ข้อดี:</h4>
                <ul>
                  <li>ไม่ต้องเขียนโค้ด JavaScript</li>
                  <li>จัดการข้อมูลใน Excel</li>
                  <li>สร้าง test ได้เร็ว</li>
                  <li>เหมาะกับ non-technical team</li>
                </ul>
              </div>
            </div>

            <div className={styles.cypressSection}>
              <h3>⚠️ Cypress Studio</h3>
              <div className={styles.approach}>
                <strong>วิธีการ:</strong> {currentScenario.cypressStudioApproach}
              </div>
              <div className={styles.limitations}>
                <h4>ข้อจำกัด:</h4>
                <ul>
                  <li>ต้องเขียนโค้ดเพิ่มเติม</li>
                  <li>จัดการข้อมูลซับซ้อน</li>
                  <li>ใช้เวลานาน</li>
                  <li>ต้องมี technical background</li>
                </ul>
              </div>
            </div>
          </div>

          <div className={styles.excelSection}>
            <div className={styles.sectionHeader}>
              <h3>📊 Excel Template</h3>
              <button 
                className={styles.toggleButton}
                onClick={() => setShowExcel(!showExcel)}
              >
                {showExcel ? 'ซ่อน' : 'แสดง'} Excel Template
              </button>
            </div>
            
            {showExcel && (
              <div className={styles.excelTable}>
                <div className={styles.excelHeader}>
                  {excelTemplate.headers.map((header, index) => (
                    <div key={index} className={styles.excelHeaderCell}>
                      {header}
                    </div>
                  ))}
                </div>
                {excelTemplate.rows.map((row, rowIndex) => (
                  <div key={rowIndex} className={styles.excelRow}>
                    {row.map((cell, cellIndex) => (
                      <div key={cellIndex} className={styles.excelCell}>
                        {cell}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className={styles.codeSection}>
            <div className={styles.sectionHeader}>
              <h3>⚡ Generated Cypress Code</h3>
              <button 
                className={styles.toggleButton}
                onClick={() => setShowGeneratedCode(!showGeneratedCode)}
              >
                {showGeneratedCode ? 'ซ่อน' : 'แสดง'} Generated Code
              </button>
            </div>
            
            {showGeneratedCode && (
              <div className={styles.codeBlock}>
                <pre>{generatedCode}</pre>
              </div>
            )}
          </div>

          <div className={styles.liveDemoSection}>
            <h3>🎯 Live Demo</h3>
            <div className={styles.demoControls}>
              <button 
                className={styles.runButton}
                onClick={runDemo}
                disabled={isRunning}
              >
                {isRunning ? 'กำลังรัน...' : 'รัน Demo'}
              </button>
            </div>
            
            <div className={styles.demoResults}>
              <div className={styles.testData}>
                <h4>Test Data:</h4>
                <div className={styles.dataList}>
                  {testData.map((data, index) => (
                    <div 
                      key={index}
                      className={clsx(
                        styles.dataItem,
                        isRunning && currentStep === index && styles.currentStep,
                        isRunning && currentStep > index && styles.completedStep
                      )}
                    >
                      <strong>{data.username}</strong> - {data.role}
                    </div>
                  ))}
                </div>
              </div>
              
              <div className={styles.testSteps}>
                <h4>Test Steps:</h4>
                <div className={styles.stepsList}>
                  <div className={styles.step}>1. เปิดหน้า /login</div>
                  <div className={styles.step}>2. กรอก username</div>
                  <div className={styles.step}>3. กรอก password</div>
                  <div className={styles.step}>4. คลิก submit</div>
                  <div className={styles.step}>5. ตรวจสอบ redirect ไป /dashboard</div>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.sandboxSection}>
            <h3>🧪 Live Sandbox (ฝังหน้าเดโม่จริง)</h3>
            <div className={styles.sandboxControls}>
              <button
                className={clsx(styles.sandboxBtn, sandboxUrl === '/ecommerce' && styles.sandboxBtnActive)}
                onClick={() => setSandboxUrl('/ecommerce')}
              >E-commerce</button>
              <button
                className={clsx(styles.sandboxBtn, sandboxUrl === '/helpdesk' && styles.sandboxBtnActive)}
                onClick={() => setSandboxUrl('/helpdesk')}
              >Helpdesk</button>
              <button
                className={clsx(styles.sandboxBtn, sandboxUrl === '/account' && styles.sandboxBtnActive)}
                onClick={() => setSandboxUrl('/account')}
              >Account</button>
              <button
                className={clsx(styles.sandboxBtn, sandboxUrl === '/dom-lab' && styles.sandboxBtnActive)}
                onClick={() => setSandboxUrl('/dom-lab')}
              >DOM Lab</button>
              <a href={sandboxUrl} className={styles.openNewTab} target="_blank" rel="noreferrer">เปิดแท็บใหม่ →</a>
            </div>
            <div className={styles.iframeWrap}>
              <iframe title="chathai-sandbox" src={sandboxUrl} className={styles.sandboxIframe} />
            </div>
            <div className={styles.sandboxHint}>
              เคล็ดลับ: เปิดหน้านี้ แล้วใช้ Excel template ของ Chathai กำหนดขั้นตอน จากนั้นสั่ง generate เพื่อรันทดสอบกับหน้าเดโม่ที่ฝังอยู่ได้ทันที
            </div>
          </div>
        </div>

        <div className={styles.conclusion}>
          <h2>สรุป</h2>
          <div className={styles.sectionHeader} style={{ marginBottom: 8 }}>
            <h3>📁 XLSX Templates per Demo</h3>
          </div>
          <div className={styles.demoResults}>
            <div className={styles.testData}>
              <h4>E-commerce</h4>
              <div className={styles.codeBlock}>
                <pre style={{ whiteSpace: 'pre-wrap' }}>{`TestScenario(des),Test case(IT),Describe,only,hook,command,value/target,chaining?
Ecommerce,Search product,,,,visit,/ecommerce,
Ecommerce,Search product,,,,get,input[placeholder="ค้นหา"],
Ecommerce,Search product,,,,type,ชา,YES
Ecommerce,Add to cart (Size),เลือก Size และหยิบใส่ตะกร้า,,,get,button:contains("M"),
Ecommerce,Add to cart (Size),,,,click,,YES
Ecommerce,Apply coupon valid,,,before,get,input[placeholder="คูปอง"],
Ecommerce,Apply coupon valid,,,before,type,CHATHAI10,YES
Ecommerce,Apply coupon valid,,,,click,button:contains("ใช้คูปอง"),YES
Ecommerce,Upload invalid file,ตรวจสอบ error ของไฟล์,,,get,input[type="file"],
Ecommerce,Upload invalid file,,,,attachFile,invalid.exe,YES
Ecommerce,Check order status,รอสถานะเปลี่ยนเป็น Shipped,,after,should,contains,สถานะ: Shipped,YES`}</pre>
              </div>
            </div>
            <div className={styles.testData}>
              <h4>Helpdesk</h4>
              <div className={styles.codeBlock}>
                <pre style={{ whiteSpace: 'pre-wrap' }}>{`TestScenario(des),Test case(IT),Describe,only,hook,command,value/target,chaining?
Helpdesk,Create ticket basic,,,,visit,/helpdesk,
Helpdesk,Create ticket basic,,,,get,input[placeholder="Title"],
Helpdesk,Create ticket basic,,,,type,Bug report,YES
Helpdesk,Upload attachments,แนบไฟล์หลายไฟล์,,,get,input[type="file"],
Helpdesk,Upload attachments,,,,attachFile,error.pdf,YES
Helpdesk,Switch role,เปลี่ยนบทบาทเป็น staff,,,,click,button:contains("สลับบทบาท"),
Helpdesk,Chat message,ส่งข้อความใน chat,,,get,input[placeholder="ข้อความ"],
Helpdesk,Chat message,,,,type,สวัสดีค่ะ,YES
Helpdesk,Chat message,,,,click,button:contains("ส่ง"),YES`}</pre>
              </div>
            </div>
            <div className={styles.testData}>
              <h4>Account</h4>
              <div className={styles.codeBlock}>
                <pre style={{ whiteSpace: 'pre-wrap' }}>{`TestScenario(des),Test case(IT),Describe,only,hook,command,value/target,chaining?
Account,Login success,,,,visit,/account,
Account,Login success,,,,get,input[placeholder="Email"],
Account,Login success,,,,type,user@chathai.dev,YES
Account,Login success,,,,get,input[placeholder="Password"],
Account,Login success,,,,type,pass123,YES
Account,Login success,,,,click,button:contains("Login"),YES
Account,2FA mock,แสดงรหัส 2FA,,,,click,button:contains("2FA mock"),
Account,Switch language,เลือกภาษาเป็น Deutsch,,,get,select,
Account,Switch language,,,,select,de,YES
Account,Switch role to admin,,,,click,button:contains("Switch Role"),`}</pre>
              </div>
            </div>
          </div>
          <div className={styles.conclusionGrid}>
            <div className={styles.chathaiAdvantage}>
              <h3>Chathai Framework</h3>
              <div className={styles.timeComparison}>
                <div className={styles.timeItem}>
                  <span className={styles.timeLabel}>เวลาสร้าง test:</span>
                  <span className={styles.timeValue}>5-10 นาที</span>
                </div>
                <div className={styles.timeItem}>
                  <span className={styles.timeLabel}>ความซับซ้อน:</span>
                  <span className={styles.timeValue}>ต่ำ</span>
                </div>
                <div className={styles.timeItem}>
                  <span className={styles.timeLabel}>ต้องเขียนโค้ด:</span>
                  <span className={styles.timeValue}>ไม่ต้อง</span>
                </div>
              </div>
            </div>
            
            <div className={styles.cypressLimitation}>
              <h3>Cypress Studio</h3>
              <div className={styles.timeComparison}>
                <div className={styles.timeItem}>
                  <span className={styles.timeLabel}>เวลาสร้าง test:</span>
                  <span className={styles.timeValue}>2-4 ชั่วโมง</span>
                </div>
                <div className={styles.timeItem}>
                  <span className={styles.timeLabel}>ความซับซ้อน:</span>
                  <span className={styles.timeValue}>สูง</span>
                </div>
                <div className={styles.timeItem}>
                  <span className={styles.timeLabel}>ต้องเขียนโค้ด:</span>
                  <span className={styles.timeValue}>ต้องเขียน</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

