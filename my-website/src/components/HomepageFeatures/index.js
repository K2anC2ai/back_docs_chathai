import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: 'Excel-Driven Automation',
    Svg: require('@site/static/img/undraw_docusaurus_mountain.svg').default,
    description: (
      <>
        Chathai Framework ให้คุณสร้าง Cypress test script ได้จาก Excel test case ง่าย ๆ ไม่ต้องเขียนโค้ดเอง
        แค่เตรียมไฟล์ Excel แล้วสั่ง generate ได้ทันที!
      </>
    ),
  },
  {
    title: 'เน้นงานจริง ครอบคลุมทุกเคส',
    Svg: require('@site/static/img/undraw_docusaurus_tree.svg').default,
    description: (
      <>
        รองรับสถานการณ์ทดสอบที่ซับซ้อน เช่น DDT, iFrame, OTP, File Upload, Multi-lang, Role-based, WebSocket และ edge case ที่ Cypress Studio ทำไม่ได้
      </>
    ),
  },
  {
    title: 'ขยายง่ายด้วย React และ CLI',
    Svg: require('@site/static/img/undraw_docusaurus_react.svg').default,
    description: (
      <>
        ต่อเติมหรือปรับแต่ง workflow ได้เต็มที่ ทั้งฝั่ง UI (React) และฝั่ง CLI พร้อม template และ utility สำหรับทีม QA/Dev สาย automation ตัวจริง
      </>
    ),
  },
];

function Feature({Svg, title, description}) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
