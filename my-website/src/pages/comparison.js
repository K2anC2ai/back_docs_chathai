import React, { useState } from 'react';
import Layout from '@theme/Layout';
import clsx from 'clsx';
import styles from './comparison.module.css';

const comparisonData = [
  {
    feature: 'Data-Driven Testing (DDT)',
    chathai: {
      support: true,
      description: 'รองรับการทดสอบด้วยข้อมูลจาก Excel หลายชุด',
      example: 'ทดสอบ login ด้วย username/password หลายชุดได้ในครั้งเดียว'
    },
    cypressStudio: {
      support: false,
      description: 'ไม่รองรับ DDT โดยตรง',
      limitation: 'ต้องเขียนโค้ดเองหรือใช้วิธีอื่น'
    }
  },
  {
    feature: 'iFrame + OTP Testing',
    chathai: {
      support: true,
      description: 'จัดการ iFrame และ OTP ได้ง่าย',
      example: 'ทดสอบ 3DS authentication, payment gateway'
    },
    cypressStudio: {
      support: false,
      description: 'iFrame และ OTP ซับซ้อน',
      limitation: 'ต้องเขียนโค้ดพิเศษ ใช้เวลาเยอะ'
    }
  },
  {
    feature: 'File Upload Testing',
    chathai: {
      support: true,
      description: 'รองรับการอัปโหลดไฟล์หลายประเภท',
      example: 'PDF, JPG, DOC, ZIP พร้อม validation'
    },
    cypressStudio: {
      support: false,
      description: 'File upload ซับซ้อน',
      limitation: 'ต้องเขียนโค้ดจัดการ file input'
    }
  },
  {
    feature: 'Multi-language Testing',
    chathai: {
      support: true,
      description: 'ทดสอบหลายภาษาได้ง่าย',
      example: 'TH, EN, DE, AT, CH ในครั้งเดียว'
    },
    cypressStudio: {
      support: false,
      description: 'ต้องสร้าง test แยก',
      limitation: 'ซ้ำซ้อน ใช้เวลานาน'
    }
  },
  {
    feature: 'Role-based Testing',
    chathai: {
      support: true,
      description: 'ทดสอบหลาย role ได้ในไฟล์เดียว',
      example: 'Admin, User, Guest permissions'
    },
    cypressStudio: {
      support: false,
      description: 'ต้องสร้าง test แยก',
      limitation: 'จัดการ role ซับซ้อน'
    }
  },
  {
    feature: 'WebSocket Testing',
    chathai: {
      support: true,
      description: 'รองรับ real-time testing',
      example: 'Chat, notifications, live updates'
    },
    cypressStudio: {
      support: false,
      description: 'WebSocket ซับซ้อน',
      limitation: 'ต้องเขียนโค้ดพิเศษ'
    }
  },
  {
    feature: 'Network Throttling',
    chathai: {
      support: true,
      description: 'จำลองสัญญาณช้าได้',
      example: '3G, 4G, WiFi simulation'
    },
    cypressStudio: {
      support: false,
      description: 'ต้องใช้ DevTools',
      limitation: 'ไม่สะดวกสำหรับ automation'
    }
  },
  {
    feature: 'Test Data Management',
    chathai: {
      support: true,
      description: 'จัดการข้อมูลใน Excel',
      example: 'แก้ไข test data ได้ง่าย ไม่ต้องเขียนโค้ด'
    },
    cypressStudio: {
      support: false,
      description: 'ต้องแก้ไขในโค้ด',
      limitation: 'ไม่สะดวกสำหรับ non-technical'
    }
  }
];

const scenarios = [
  {
    title: 'E-commerce Checkout Flow',
    description: 'ทดสอบการชำระเงินแบบ 3DS + OTP + File Upload',
    chathaiTime: '5 นาที',
    cypressStudioTime: '2-3 ชั่วโมง',
    complexity: 'High'
  },
  {
    title: 'Multi-language Website',
    description: 'ทดสอบเว็บไซต์ 5 ภาษา (TH, EN, DE, AT, CH)',
    chathaiTime: '10 นาที',
    cypressStudioTime: '1-2 วัน',
    complexity: 'Medium'
  },
  {
    title: 'Admin Dashboard',
    description: 'ทดสอบ 3 roles (Admin, Manager, User) พร้อม permissions',
    chathaiTime: '15 นาที',
    cypressStudioTime: '4-6 ชั่วโมง',
    complexity: 'High'
  },
  {
    title: 'Real-time Chat App',
    description: 'ทดสอบ WebSocket + File sharing + Notifications',
    chathaiTime: '8 นาที',
    cypressStudioTime: '3-4 ชั่วโมง',
    complexity: 'Very High'
  }
];

export default function ComparisonPage() {
  const [selectedScenario, setSelectedScenario] = useState(0);
  const [activeTab, setActiveTab] = useState('features');

  return (
    <Layout title="Chathai vs Cypress Studio" description="เปรียบเทียบ Chathai Framework กับ Cypress Studio">
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>Chathai Framework vs Cypress Studio</h1>
          <p className={styles.subtitle}>
            เปรียบเทียบเครื่องมือทดสอบอัตโนมัติที่เหมาะกับงานจริง
          </p>
        </header>

        <div className={styles.tabs}>
          <button 
            className={clsx(styles.tab, activeTab === 'features' && styles.activeTab)}
            onClick={() => setActiveTab('features')}
          >
            เปรียบเทียบฟีเจอร์
          </button>
          <button 
            className={clsx(styles.tab, activeTab === 'scenarios' && styles.activeTab)}
            onClick={() => setActiveTab('scenarios')}
          >
            สถานการณ์จริง
          </button>
          <button 
            className={clsx(styles.tab, activeTab === 'demo' && styles.activeTab)}
            onClick={() => setActiveTab('demo')}
          >
            Live Demo
          </button>
        </div>

        {activeTab === 'features' && (
          <div className={styles.featuresSection}>
            <h2 className={styles.sectionTitle}>เปรียบเทียบฟีเจอร์</h2>
            <div className={styles.comparisonTable}>
              <div className={styles.tableHeader}>
                <div className={styles.featureCol}>ฟีเจอร์</div>
                <div className={styles.chathaiCol}>Chathai Framework</div>
                <div className={styles.cypressCol}>Cypress Studio</div>
              </div>
              {comparisonData.map((item, index) => (
                <div key={index} className={styles.tableRow}>
                  <div className={styles.featureCell}>
                    <strong>{item.feature}</strong>
                  </div>
                  <div className={styles.chathaiCell}>
                    <div className={styles.supportBadge}>
                      {item.chathai.support ? '✅ รองรับ' : '❌ ไม่รองรับ'}
                    </div>
                    <p>{item.chathai.description}</p>
                    {item.chathai.example && (
                      <small className={styles.example}>{item.chathai.example}</small>
                    )}
                  </div>
                  <div className={styles.cypressCell}>
                    <div className={styles.supportBadge}>
                      {item.cypressStudio.support ? '✅ รองรับ' : '❌ ไม่รองรับ'}
                    </div>
                    <p>{item.cypressStudio.description}</p>
                    {item.cypressStudio.limitation && (
                      <small className={styles.limitation}>{item.cypressStudio.limitation}</small>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'scenarios' && (
          <div className={styles.scenariosSection}>
            <h2 className={styles.sectionTitle}>สถานการณ์จริง</h2>
            <div className={styles.scenarioTabs}>
              {scenarios.map((scenario, index) => (
                <button
                  key={index}
                  className={clsx(styles.scenarioTab, selectedScenario === index && styles.activeScenario)}
                  onClick={() => setSelectedScenario(index)}
                >
                  {scenario.title}
                </button>
              ))}
            </div>
            <div className={styles.scenarioContent}>
              <h3>{scenarios[selectedScenario].title}</h3>
              <p className={styles.scenarioDescription}>
                {scenarios[selectedScenario].description}
              </p>
              <div className={styles.timeComparison}>
                <div className={styles.chathaiTime}>
                  <h4>⏱️ Chathai Framework</h4>
                  <div className={styles.timeValue}>{scenarios[selectedScenario].chathaiTime}</div>
                  <ul>
                    <li>สร้าง test case ใน Excel</li>
                    <li>Generate script อัตโนมัติ</li>
                    <li>รัน test ได้ทันที</li>
                  </ul>
                </div>
                <div className={styles.cypressTime}>
                  <h4>⏱️ Cypress Studio</h4>
                  <div className={styles.timeValue}>{scenarios[selectedScenario].cypressStudioTime}</div>
                  <ul>
                    <li>Record test steps</li>
                    <li>เขียนโค้ดเพิ่มเติม</li>
                    <li>Debug และแก้ไข</li>
                    <li>จัดการ edge cases</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'demo' && (
          <div className={styles.demoSection}>
            <h2 className={styles.sectionTitle}>Live Demo</h2>
            <div className={styles.demoContainer}>
              <div className={styles.demoCard}>
                <h3>🎯 ทดสอบ E-commerce Checkout</h3>
                <p>ลองใช้ Chathai Framework กับสถานการณ์จริง</p>
                <div className={styles.demoButtons}>
                  <a href="/ecommerce" className={styles.demoButton}>
                    ดู E-commerce Demo
                  </a>
                  <a href="/helpdesk" className={styles.demoButton}>
                    ดู Helpdesk Demo
                  </a>
                  <a href="/account" className={styles.demoButton}>
                    ดู Account Demo
                  </a>
                </div>
              </div>
              <div className={styles.demoCard}>
                <h3>📊 Excel Template</h3>
                <p>ดูตัวอย่าง Excel template ที่ใช้สร้าง test</p>
                <div className={styles.templatePreview}>
                  <div className={styles.excelRow}>
                    <div className={styles.excelCell}>TestScenario</div>
                    <div className={styles.excelCell}>Test Case</div>
                    <div className={styles.excelCell}>Command</div>
                    <div className={styles.excelCell}>Value</div>
                  </div>
                  <div className={styles.excelRow}>
                    <div className={styles.excelCell}>Login</div>
                    <div className={styles.excelCell}>User Login</div>
                    <div className={styles.excelCell}>visit</div>
                    <div className={styles.excelCell}>/login</div>
                  </div>
                  <div className={styles.excelRow}>
                    <div className={styles.excelCell}>Login</div>
                    <div className={styles.excelCell}>User Login</div>
                    <div className={styles.excelCell}>type</div>
                    <div className={styles.excelCell}>username</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className={styles.conclusion}>
          <h2>สรุป</h2>
          <div className={styles.conclusionGrid}>
            <div className={styles.chathaiAdvantage}>
              <h3>🏆 ข้อดีของ Chathai Framework</h3>
              <ul>
                <li>ไม่ต้องเขียนโค้ด JavaScript</li>
                <li>รองรับสถานการณ์ซับซ้อน</li>
                <li>จัดการ test data ได้ง่าย</li>
                <li>เหมาะกับ non-technical team</li>
                <li>สร้าง test ได้เร็วขึ้น 10 เท่า</li>
              </ul>
            </div>
            <div className={styles.cypressLimitation}>
              <h3>⚠️ ข้อจำกัดของ Cypress Studio</h3>
              <ul>
                <li>ต้องเขียนโค้ดเพิ่มเติม</li>
                <li>ไม่รองรับ DDT, iFrame, OTP</li>
                <li>จัดการ test data ซับซ้อน</li>
                <li>ต้องมี technical background</li>
                <li>ใช้เวลานานในการสร้าง test</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

