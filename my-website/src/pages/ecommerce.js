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
  const [file, setFile] = useState(null);
  const [fileError, setFileError] = useState('');
  const [orderStatus, setOrderStatus] = useState('Packing');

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

  function applyCoupon() {
    const c = COUPONS[coupon.toUpperCase()];
    if (!c) setCouponMsg('ไม่พบคูปอง');
    else if (!c.valid) setCouponMsg('คูปองหมดอายุ');
    else setCouponMsg(`ลดราคา ${c.discount} บาท`);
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
        <button style={chathaiBtn} onClick={applyCoupon}>ใช้คูปอง</button>
        <span style={{ marginLeft: 8, color: couponMsg.includes('ลด') ? 'green' : 'red' }}>{couponMsg}</span>
      </section>
      <section style={chathaiCard}>
        <h2 style={{ color: 'var(--ifm-color-primary-dark)' }}>Checkout</h2>
        <input placeholder="Email" defaultValue="user@chathai.dev" style={{ ...inputStyle }} /><br />
        <input placeholder="Phone" maxLength={10} style={{ ...inputStyle }} /><br />
        <select style={{ ...inputStyle }}>
          <option>ไทย</option>
          <option>DE</option>
          <option>AT</option>
          <option>CH</option>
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
        <h2 style={{ color: 'var(--ifm-color-primary-dark)' }}>3DS/OTP Mock</h2>
        <button style={chathaiBtn} onClick={() => alert('OTP: 123456')}>ขอ OTP</button>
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