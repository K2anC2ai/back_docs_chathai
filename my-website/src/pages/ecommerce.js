// ตัวอย่างสำหรับทุกหน้า demo
// filepath: c:\Users\headf\Desktop\docs-chathai\my-website\src\pages\ecommerce.js
import React, { useState } from 'react';

const PRODUCTS = [
  { id: 1, name: 'ชาไทยเย็น', tags: ['drink'], price: 45, stock: { S: 0, M: 5, L: 2 } },
  { id: 2, name: 'ชาเขียว', tags: ['drink'], price: 40, stock: { S: 3, M: 0, L: 1 } },
  { id: 3, name: 'ขนมปังปิ้ง', tags: ['food'], price: 25, stock: { S: 5, M: 5, L: 5 } },
];

const COUPONS = {
  'CHATHAI10': { valid: true, discount: 10 },
  'EXPIRED': { valid: false, discount: 0 }
};

const chathaiCard = {
  border: '1.5px solid var(--ifm-color-primary)',
  borderRadius: 12,
  padding: 16,
  background: 'var(--ifm-color-primary-lightest)',
  boxShadow: '0 2px 8px #e07a2a22',
  marginBottom: 16,
  minWidth: 180,
};

const chathaiBtn = {
  background: 'var(--ifm-color-primary)',
  color: '#fff',
  border: 'none',
  borderRadius: 6,
  padding: '6px 16px',
  margin: '0 4px',
  cursor: 'pointer',
  fontWeight: 600,
  fontFamily: 'inherit',
};

export default function EcommerceDemo() {
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState([]);
  const [coupon, setCoupon] = useState('');
  const [couponMsg, setCouponMsg] = useState('');
  const [isApplyingCoupon, setIsApplyingCoupon] = useState(false);
  const [file, setFile] = useState(null);
  const [fileError, setFileError] = useState('');
  const [orderStatus, setOrderStatus] = useState('Packing');
  const [networkProfile, setNetworkProfile] = useState('Normal');
  const [email, setEmail] = useState('user@chathai.dev');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('ไทย');
  const [otpMsg, setOtpMsg] = useState('');

  const filtered = PRODUCTS.filter(p => p.name.includes(search));

  React.useEffect(() => {
    if (orderStatus === 'Packing') {
      const t = setTimeout(() => setOrderStatus('Shipped'), 2000);
      return () => clearTimeout(t);
    }
  }, [orderStatus]);

  function addToCart(product, size) {
    setCart([...cart, { ...product, size }]);
  }

  function getNetworkDelayMs() {
    if (networkProfile === '3G') return 1200;
    if (networkProfile === 'Slow 4G') return 600;
    return 150; // Normal
  }

  function applyCoupon() {
    setIsApplyingCoupon(true);
    setCouponMsg('กำลังตรวจสอบคูปอง...');
    const delay = getNetworkDelayMs();
    setTimeout(() => {
      const c = COUPONS[coupon.toUpperCase()];
      if (!c) setCouponMsg('ไม่พบคูปอง');
      else if (!c.valid) setCouponMsg('คูปองหมดอายุ');
      else setCouponMsg(`ลดราคา ${c.discount} บาท`);
      setIsApplyingCoupon(false);
    }, delay);
  }

  function handleFile(e) {
    const f = e.target.files[0];
    if (!f) return;
    if (!['application/pdf', 'image/jpeg'].includes(f.type)) {
      setFileError('ไฟล์ต้องเป็น .pdf หรือ .jpg เท่านั้น');
      setFile(null);
    } else {
      setFile(f);
      setFileError('');
    }
  }

  // DDT Demo: ตัวอย่างข้อมูลหลายชุด
  const DDT_DATA = [
    { email: 'user1@chathai.dev', phone: '0811111111', country: 'ไทย', coupon: 'CHATHAI10' },
    { email: 'user2@chathai.dev', phone: '0822222222', country: 'DE', coupon: 'EXPIRED' },
    { email: 'user3@chathai.dev', phone: '0833333333', country: 'AT', coupon: 'CHATHAI10' },
  ];

  const [ddtIndex, setDdtIndex] = useState(0);
  const [isRunningDDT, setIsRunningDDT] = useState(false);

  function runDDTDemo() {
    if (isRunningDDT) return;
    setIsRunningDDT(true);
    let idx = 0;
    function runNext() {
      const row = DDT_DATA[idx];
      setEmail(row.email);
      setPhone(row.phone);
      setCountry(row.country);
      setCoupon(row.coupon);
      setDdtIndex(idx);
      applyCoupon();
      idx += 1;
      if (idx < DDT_DATA.length) {
        setTimeout(runNext, 1000 + getNetworkDelayMs());
      } else {
        setTimeout(() => setIsRunningDDT(false), 500);
      }
    }
    runNext();
  }

  // iFrame OTP mock: ฟังข้อความจาก iframe
  React.useEffect(() => {
    function onMessage(ev) {
      if (ev?.data?.type === 'OTP_SUBMIT') {
        setOtpMsg(`OTP ส่งแล้ว: ${ev.data.code}`);
        setTimeout(() => setOtpMsg(''), 2000);
      }
    }
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  return (
    <main style={{ fontFamily: 'Prompt, sans-serif', background: 'var(--ifm-color-primary-lightest)', minHeight: '100vh', padding: 24 }}>
      <h1 style={{ color: 'var(--ifm-color-primary)', fontWeight: 800, fontSize: 36, marginBottom: 8 }}>E-commerce Mini Demo</h1>
      <div style={{ color: 'var(--ifm-color-primary-dark)', marginBottom: 24 }}>Chathai Framework Showcase</div>
      <section style={chathaiCard}>
        <h2 style={{ color: 'var(--ifm-color-primary-dark)' }}>Product List</h2>
        <input
          placeholder="ค้นหา"
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ padding: 8, borderRadius: 6, border: '1px solid #ccc', marginBottom: 12, width: 200 }}
        />
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          {filtered.map(p => (
            <div key={p.id} style={{ ...chathaiCard, minWidth: 160, background: '#fff' }}>
              <b style={{ color: 'var(--ifm-color-primary)' }}>{p.name}</b><br />
              <span style={{ color: '#555' }}>ราคา {p.price} บาท</span><br />
              <div style={{ marginTop: 8 }}>
                Size:
                {Object.entries(p.stock).map(([size, stock]) =>
                  <button key={size} disabled={stock === 0}
                    style={{
                      ...chathaiBtn,
                      opacity: stock === 0 ? 0.4 : 1,
                      background: stock === 0 ? '#eee' : 'var(--ifm-color-primary)'
                    }}
                    onClick={() => addToCart(p, size)}>
                    {size} {stock === 0 ? '(หมด)' : ''}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
      <section style={chathaiCard}>
        <h2 style={{ color: 'var(--ifm-color-primary-dark)' }}>Cart</h2>
        {cart.length === 0 ? <span style={{ color: '#888' }}>ยังไม่มีสินค้า</span> :
          <ul>
            {cart.map((item, idx) =>
              <li key={idx}>{item.name} ({item.size}) - {item.price} บาท</li>
            )}
          </ul>
        }
        <input
          placeholder="คูปอง"
          value={coupon}
          onChange={e => setCoupon(e.target.value)}
          style={{ padding: 6, borderRadius: 6, border: '1px solid #ccc', marginRight: 8 }}
        />
        <button style={chathaiBtn} onClick={applyCoupon} disabled={isApplyingCoupon}>
          {isApplyingCoupon ? `กำลังใช้คูปอง (${networkProfile})...` : 'ใช้คูปอง'}
        </button>
        <span style={{ marginLeft: 8, color: couponMsg.includes('ลด') ? 'green' : 'red' }}>{couponMsg}</span>
        <div style={{ marginTop: 8 }}>
          Network: 
          <select value={networkProfile} onChange={e => setNetworkProfile(e.target.value)} style={{ marginLeft: 8, padding: 4, borderRadius: 6, border: '1px solid #ccc' }}>
            <option>Normal</option>
            <option>Slow 4G</option>
            <option>3G</option>
          </select>
        </div>
      </section>
      <section style={chathaiCard}>
        <h2 style={{ color: 'var(--ifm-color-primary-dark)' }}>Checkout</h2>
        <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} style={{ ...inputStyle }} /><br />
        <input placeholder="Phone" maxLength={10} value={phone} onChange={e => setPhone(e.target.value)} style={{ ...inputStyle }} /><br />
        <select data-testid="countrySelect" style={{ ...inputStyle }} value={country} onChange={e => setCountry(e.target.value)}>
          <option value="ไทย">ไทย</option>
          <option value="DE">DE</option>
          <option value="AT">AT</option>
          <option value="CH">CH</option>
        </select>
        <input placeholder="รหัสไปรษณีย์" style={{ ...inputStyle }} /><br />
        <h3 style={{ color: 'var(--ifm-color-primary)' }}>Payment</h3>
        <select style={{ ...inputStyle }}>
          <option>Card</option>
          <option>COD</option>
          <option>Split Pay</option>
          <option>PayPal</option>
        </select>
        <h3 style={{ color: 'var(--ifm-color-primary)' }}>แนบใบกำกับภาษี</h3>
        <input type="file" accept=".pdf,.jpg" onChange={handleFile} style={{ marginBottom: 8 }} />
        {file && <span style={{ color: 'green' }}>ไฟล์: {file.name}</span>}
        {fileError && <span style={{ color: 'red' }}>{fileError}</span>}
      </section>
      <section style={chathaiCard}>
        <h2 style={{ color: 'var(--ifm-color-primary-dark)' }}>DDT Runner</h2>
        <button style={chathaiBtn} onClick={runDDTDemo} disabled={isRunningDDT}>
          {isRunningDDT ? 'กำลังรัน DDT...' : 'รัน DDT ตัวอย่าง (3 แถว)'}
        </button>
        <div style={{ marginTop: 8, color: '#666' }}>แถวข้อมูลปัจจุบัน: {ddtIndex + 1} / {DDT_DATA.length}</div>
      </section>
      <section style={chathaiCard}>
        <h2 style={{ color: 'var(--ifm-color-primary-dark)' }}>3DS/OTP Mock (iFrame)</h2>
        <div style={{ marginBottom: 8, color: '#666' }}>เดโม่ iFrame ส่ง OTP กลับมาที่หน้าแม่ผ่าน postMessage</div>
        <div style={{ position: 'relative', border: '1px solid #ddd', borderRadius: 8, overflow: 'hidden', height: 160, background: '#fff' }}>
          <iframe
            title="otp-iframe"
            style={{ width: '100%', height: '100%', border: 0 }}
            srcDoc={`<!DOCTYPE html><html><body style=\"font-family: sans-serif; padding:16px;\"><h3 style=\"margin:0 0 8px; color:#e07a2a\">Payment iFrame</h3><input id=\"otp\" placeholder=\"OTP\" style=\"padding:8px;border:1px solid #ccc;border-radius:6px\"/><button style=\"margin-left:8px;padding:8px 12px;border:0;background:#e07a2a;color:#fff;border-radius:6px;cursor:pointer\" onclick=\"parent.postMessage({type:'OTP_SUBMIT',code:document.getElementById('otp').value}, '*')\">Submit</button></body></html>`}
          />
        </div>
        {otpMsg && <div style={{ marginTop: 8, color: 'green', fontWeight: 600 }}>{otpMsg}</div>}
        <button style={{ ...chathaiBtn, marginTop: 8 }} onClick={() => alert('OTP: 123456')}>ขอ OTP ทดสอบ</button>
      </section>
      <section style={chathaiCard}>
        <h2 style={{ color: 'var(--ifm-color-primary-dark)' }}>XLSX Template Example (แยกเป็นแต่ละเคส)</h2>

        {/* 1) Search product */}
        <h3 style={{ color: 'var(--ifm-color-primary)' }}>1) Search Product</h3>
        <div style={{ background:'#f8f9fa', border:'1px solid #ddd', borderRadius:8, overflow:'hidden', fontFamily:'monospace', marginBottom:12 }}>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(8, 1fr)', background:'var(--ifm-color-primary)', color:'#fff', fontWeight:700 }}>
            {['TestScenario(des)','Test case(IT)','Describe','only','hook','command','value/target','chaining?'].map((h,i)=>(
              <div key={i} style={{ padding:'8px 10px', borderRight:'1px solid rgba(255,255,255,.2)' }}>{h}</div>
            ))}
          </div>
          {[
            ['Ecommerce','Search product','','','','visit','/ecommerce',''],
            ['Ecommerce','Search product','','','','get','input[placeholder="ค้นหา"]',''],
            ['Ecommerce','Search product','','','','type','ชา','YES']
          ].map((row,ri)=> (
            <div key={ri} style={{ display:'grid', gridTemplateColumns:'repeat(8, 1fr)', borderTop:'1px solid #eee', background: ri%2? '#fff':'#fbfbfb' }}>
              {row.map((c,ci)=> (<div key={ci} style={{ padding:'8px 10px', borderRight:'1px solid #eee' }}>{c}</div>))}
            </div>
          ))}
        </div>

        {/* 2) Add to cart with size */}
        <h3 style={{ color: 'var(--ifm-color-primary)' }}>2) Add To Cart (เลือก Size)</h3>
        <div style={{ background:'#f8f9fa', border:'1px solid #ddd', borderRadius:8, overflow:'hidden', fontFamily:'monospace', marginBottom:12 }}>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(8, 1fr)', background:'var(--ifm-color-primary)', color:'#fff', fontWeight:700 }}>
            {['TestScenario(des)','Test case(IT)','Describe','only','hook','command','value/target','chaining?'].map((h,i)=>(
              <div key={i} style={{ padding:'8px 10px', borderRight:'1px solid rgba(255,255,255,.2)' }}>{h}</div>
            ))}
          </div>
          {[
            ['Ecommerce','Add to cart (Size)','เลือก Size และหยิบใส่ตะกร้า','','','get','button:contains("M")',''],
            ['Ecommerce','Add to cart (Size)','','','','click','','YES']
          ].map((row,ri)=> (
            <div key={ri} style={{ display:'grid', gridTemplateColumns:'repeat(8, 1fr)', borderTop:'1px solid #eee', background: ri%2? '#fff':'#fbfbfb' }}>
              {row.map((c,ci)=> (<div key={ci} style={{ padding:'8px 10px', borderRight:'1px solid #eee' }}>{c}</div>))}
            </div>
          ))}
        </div>

        {/* 3) Apply coupon (valid/expired) */}
        <h3 style={{ color: 'var(--ifm-color-primary)' }}>3) Apply Coupon (Valid/Expired)</h3>
        <div style={{ background:'#f8f9fa', border:'1px solid #ddd', borderRadius:8, overflow:'hidden', fontFamily:'monospace', marginBottom:12 }}>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(8, 1fr)', background:'var(--ifm-color-primary)', color:'#fff', fontWeight:700 }}>
            {['TestScenario(des)','Test case(IT)','Describe','only','hook','command','value/target','chaining?'].map((h,i)=>(
              <div key={i} style={{ padding:'8px 10px', borderRight:'1px solid rgba(255,255,255,.2)' }}>{h}</div>
            ))}
          </div>
          {[
            ['Ecommerce','Apply coupon valid','','','before','get','input[placeholder="คูปอง"]',''],
            ['Ecommerce','Apply coupon valid','','','before','type','CHATHAI10','YES'],
            ['Ecommerce','Apply coupon valid','','','','click','button:contains("ใช้คูปอง")','YES'],
            ['Ecommerce','Apply coupon expired','ตรวจสอบข้อความคูปองหมดอายุ','','before','type','EXPIRED',''],
            ['Ecommerce','Apply coupon expired','','','','click','button:contains("ใช้คูปอง")','YES']
          ].map((row,ri)=> (
            <div key={ri} style={{ display:'grid', gridTemplateColumns:'repeat(8, 1fr)', borderTop:'1px solid #eee', background: ri%2? '#fff':'#fbfbfb' }}>
              {row.map((c,ci)=> (<div key={ci} style={{ padding:'8px 10px', borderRight:'1px solid #eee' }}>{c}</div>))}
            </div>
          ))}
        </div>

        {/* 4) File upload (invalid/valid) */}
        <h3 style={{ color: 'var(--ifm-color-primary)' }}>4) File Upload (Invalid/Valid)</h3>
        <div style={{ background:'#f8f9fa', border:'1px solid #ddd', borderRadius:8, overflow:'hidden', fontFamily:'monospace', marginBottom:12 }}>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(8, 1fr)', background:'var(--ifm-color-primary)', color:'#fff', fontWeight:700 }}>
            {['TestScenario(des)','Test case(IT)','Describe','only','hook','command','value/target','chaining?'].map((h,i)=>(
              <div key={i} style={{ padding:'8px 10px', borderRight:'1px solid rgba(255,255,255,.2)' }}>{h}</div>
            ))}
          </div>
          {[
            ['Ecommerce','Upload invalid file','Expect error message','','','get','input[type="file"]',''],
            ['Ecommerce','Upload invalid file','','','','attachFile','invalid.exe','YES'],
            ['Ecommerce','Upload valid file','Accept pdf/jpg','','','get','input[type="file"]',''],
            ['Ecommerce','Upload valid file','','','','attachFile','invoice.pdf','YES']
          ].map((row,ri)=> (
            <div key={ri} style={{ display:'grid', gridTemplateColumns:'repeat(8, 1fr)', borderTop:'1px solid #eee', background: ri%2? '#fff':'#fbfbfb' }}>
              {row.map((c,ci)=> (<div key={ci} style={{ padding:'8px 10px', borderRight:'1px solid #eee' }}>{c}</div>))}
            </div>
          ))}
        </div>

        {/* 5) iFrame + OTP (mock) */}
        <h3 style={{ color: 'var(--ifm-color-primary)' }}>5) iFrame + OTP (Mock)</h3>
        <div style={{ background:'#f8f9fa', border:'1px solid #ddd', borderRadius:8, overflow:'hidden', fontFamily:'monospace' }}>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(8, 1fr)', background:'var(--ifm-color-primary)', color:'#fff', fontWeight:700 }}>
            {['TestScenario(des)','Test case(IT)','Describe','only','hook','command','value/target','chaining?'].map((h,i)=>(
              <div key={i} style={{ padding:'8px 10px', borderRight:'1px solid rgba(255,255,255,.2)' }}>{h}</div>
            ))}
          </div>
          {[
            ['Ecommerce','Payment OTP (mock)','กรอก OTP ใน iFrame แล้วส่งกลับ','','','get','iframe:contains("Payment iFrame")',''],
            ['Ecommerce','Payment OTP (mock)','','','','within','input#otp',''],
            ['Ecommerce','Payment OTP (mock)','','','','type','123456','YES'],
            ['Ecommerce','Payment OTP (mock)','','','','click','button:contains("Submit")','YES'],
            ['Ecommerce','Payment OTP (mock)','','','after','should','contains,OTP ส่งแล้ว','YES']
          ].map((row,ri)=> (
            <div key={ri} style={{ display:'grid', gridTemplateColumns:'repeat(8, 1fr)', borderTop:'1px solid #eee', background: ri%2? '#fff':'#fbfbfb' }}>
              {row.map((c,ci)=> (<div key={ci} style={{ padding:'8px 10px', borderRight:'1px solid #eee' }}>{c}</div>))}
            </div>
          ))}
        </div>

        <div style={{ marginTop: 8, color: '#666' }}>
          หมายเหตุ: คอลัมน์ command เช่น attachFile/within เป็นตัวอย่าง mapping; สามารถปรับให้ตรงกับชุดคำสั่งที่ Chathai รองรับในโปรเจคของคุณได้
        </div>
      </section>
      <section style={chathaiCard}>
        <h2 style={{ color: 'var(--ifm-color-primary-dark)' }}>Order Summary</h2>
        <b style={{ color: 'var(--ifm-color-primary)' }}>สถานะ: {orderStatus}</b>
      </section>
      <div style={footerStyle}>
        Chathai เด่น: DDT, iFrame+OTP, File upload, Network throttle
      </div>
    </main>
  );
}

const inputStyle = {
  padding: 8,
  borderRadius: 6,
  border: '1px solid #ccc',
  margin: '4px 0',
  width: 220
};

const footerStyle = {
  marginTop: 32,
  background: 'var(--ifm-color-primary)',
  color: '#fff',
  borderRadius: 8,
  padding: 16,
  fontWeight: 600,
  fontSize: 18,
  textAlign: 'center'
};