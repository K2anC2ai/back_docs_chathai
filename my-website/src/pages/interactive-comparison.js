import React, { useState, useEffect } from 'react';
import Layout from '@theme/Layout';
import clsx from 'clsx';
import styles from './interactive-comparison.module.css';

const testScenarios = [
  {
    id: 'simple-login',
    name: 'Simple Login Test',
    description: 'ทดสอบการล็อกอินพื้นฐาน',
    complexity: 'Low',
    chathaiTime: '2 นาที',
    cypressTime: '10 นาที'
  },
  {
    id: 'ddt-login',
    name: 'Data-Driven Login',
    description: 'ทดสอบล็อกอินด้วยข้อมูลหลายชุด',
    complexity: 'Medium',
    chathaiTime: '3 นาที',
    cypressTime: '45 นาที'
  },
  {
    id: 'payment-flow',
    name: 'Payment Flow with OTP',
    description: 'ทดสอบการชำระเงินพร้อม OTP',
    complexity: 'High',
    chathaiTime: '5 นาที',
    cypressTime: '2 ชั่วโมง'
  },
  {
    id: 'multilang-site',
    name: 'Multi-language Website',
    description: 'ทดสอบเว็บไซต์หลายภาษา',
    complexity: 'Medium',
    chathaiTime: '8 นาที',
    cypressTime: '3 ชั่วโมง'
  },
  {
    id: 'role-based',
    name: 'Role-based Testing',
    description: 'ทดสอบสิทธิ์ผู้ใช้หลายระดับ',
    complexity: 'High',
    chathaiTime: '10 นาที',
    cypressTime: '4 ชั่วโมง'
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

export default function InteractiveComparison() {
  const [selectedScenario, setSelectedScenario] = useState('simple-login');
  const [currentStep, setCurrentStep] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [showExcel, setShowExcel] = useState(false);
  const [showGeneratedCode, setShowGeneratedCode] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const currentScenario = testScenarios.find(s => s.id === selectedScenario);

  const generatedCode = `describe('${currentScenario.name}', () => {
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

  const getComplexityColor = (complexity) => {
    switch (complexity) {
      case 'Low': return '#28a745';
      case 'Medium': return '#ffc107';
      case 'High': return '#dc3545';
      default: return '#6c757d';
    }
  };

  return (
    <Layout title="Interactive Comparison" description="เปรียบเทียบ Chathai Framework กับ Cypress Studio แบบ interactive">
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>Interactive Comparison</h1>
          <p className={styles.subtitle}>
            เปรียบเทียบ Chathai Framework กับ Cypress Studio แบบ interactive
          </p>
        </header>

        <div className={styles.scenarioSelector}>
          <h3>เลือกสถานการณ์ทดสอบ:</h3>
          <div className={styles.scenarioGrid}>
            {testScenarios.map((scenario) => (
              <button
                key={scenario.id}
                className={clsx(styles.scenarioCard, selectedScenario === scenario.id && styles.activeScenario)}
                onClick={() => setSelectedScenario(scenario.id)}
              >
                <div className={styles.scenarioName}>{scenario.name}</div>
                <div className={styles.scenarioDescription}>{scenario.description}</div>
                <div className={styles.complexityBadge} style={{ backgroundColor: getComplexityColor(scenario.complexity) }}>
                  {scenario.complexity}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className={styles.comparisonTabs}>
          <button 
            className={clsx(styles.tab, activeTab === 'overview' && styles.activeTab)}
            onClick={() => setActiveTab('overview')}
          >
            ภาพรวม
          </button>
          <button 
            className={clsx(styles.tab, activeTab === 'excel' && styles.activeTab)}
            onClick={() => setActiveTab('excel')}
          >
            Excel Template
          </button>
          <button 
            className={clsx(styles.tab, activeTab === 'code' && styles.activeTab)}
            onClick={() => setActiveTab('code')}
          >
            Generated Code
          </button>
          <button 
            className={clsx(styles.tab, activeTab === 'demo' && styles.activeTab)}
            onClick={() => setActiveTab('demo')}
          >
            Live Demo
          </button>
        </div>

        {activeTab === 'overview' && (
          <div className={styles.overviewSection}>
            <div className={styles.comparisonGrid}>
              <div className={styles.chathaiCard}>
                <h3>🏆 Chathai Framework</h3>
                <div className={styles.timeInfo}>
                  <span className={styles.timeLabel}>เวลา:</span>
                  <span className={styles.timeValue}>{currentScenario.chathaiTime}</span>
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
              
              <div className={styles.cypressCard}>
                <h3>⚠️ Cypress Studio</h3>
                <div className={styles.timeInfo}>
                  <span className={styles.timeLabel}>เวลา:</span>
                  <span className={styles.timeValue}>{currentScenario.cypressTime}</span>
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
          </div>
        )}

        {activeTab === 'excel' && (
          <div className={styles.excelSection}>
            <h3>📊 Excel Template</h3>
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
          </div>
        )}

        {activeTab === 'code' && (
          <div className={styles.codeSection}>
            <h3>⚡ Generated Cypress Code</h3>
            <div className={styles.codeBlock}>
              <pre>{generatedCode}</pre>
            </div>
          </div>
        )}

        {activeTab === 'demo' && (
          <div className={styles.demoSection}>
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
        )}

        <div className={styles.conclusion}>
          <h2>สรุป</h2>
          <div className={styles.conclusionGrid}>
            <div className={styles.chathaiAdvantage}>
              <h3>Chathai Framework</h3>
              <div className={styles.advantageList}>
                <div className={styles.advantageItem}>
                  <span className={styles.advantageIcon}>⚡</span>
                  <span>เร็วขึ้น 10 เท่า</span>
                </div>
                <div className={styles.advantageItem}>
                  <span className={styles.advantageIcon}>🎯</span>
                  <span>ไม่ต้องเขียนโค้ด</span>
                </div>
                <div className={styles.advantageItem}>
                  <span className={styles.advantageIcon}>👥</span>
                  <span>เหมาะกับทุกคน</span>
                </div>
                <div className={styles.advantageItem}>
                  <span className={styles.advantageIcon}>📊</span>
                  <span>จัดการข้อมูลง่าย</span>
                </div>
              </div>
            </div>
            
            <div className={styles.cypressLimitation}>
              <h3>Cypress Studio</h3>
              <div className={styles.limitationList}>
                <div className={styles.limitationItem}>
                  <span className={styles.limitationIcon}>⏰</span>
                  <span>ใช้เวลานาน</span>
                </div>
                <div className={styles.limitationItem}>
                  <span className={styles.limitationIcon}>💻</span>
                  <span>ต้องเขียนโค้ด</span>
                </div>
                <div className={styles.limitationItem}>
                  <span className={styles.limitationIcon}>👨‍💻</span>
                  <span>เหมาะกับ Developer</span>
                </div>
                <div className={styles.limitationItem}>
                  <span className={styles.limitationIcon}>🔧</span>
                  <span>จัดการข้อมูลซับซ้อน</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

