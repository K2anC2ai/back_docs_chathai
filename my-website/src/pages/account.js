import React, { useState } from 'react';

const chathaiCard = {
  border: '1.5px solid var(--ifm-color-primary)',
  borderRadius: 12,
  padding: 16,
  background: 'var(--ifm-color-primary-lightest)',
  boxShadow: '0 2px 8px #e07a2a22',
  marginBottom: 16,
  maxWidth: 500,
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

export default function AccountDemo() {
  const [lang, setLang] = useState('th');
  const [rtl, setRtl] = useState(false);
  const [role, setRole] = useState('user');
  const [avatar, setAvatar] = useState(null);

  function handleAvatar(e) {
    setAvatar(e.target.files[0]);
  }

  return (
    <main dir={rtl ? 'rtl' : 'ltr'} style={{ fontFamily: 'Prompt, sans-serif', background: 'var(--ifm-color-primary-lightest)', minHeight: '100vh', padding: 24 }}>
      <h1 style={{ color: 'var(--ifm-color-primary)', fontWeight: 800, fontSize: 36, marginBottom: 8 }}>Account & Security Demo</h1>
      <div style={{ color: 'var(--ifm-color-primary-dark)', marginBottom: 24 }}>Chathai Framework Showcase</div>
      <section style={chathaiCard}>
        <h2 style={{ color: 'var(--ifm-color-primary-dark)' }}>Login</h2>
        <input placeholder="Email" style={{ ...inputStyle }} />
        <input placeholder="Password" type="password" style={{ ...inputStyle }} />
        <div>
          <button style={chathaiBtn}>Login</button>
          <button style={{ ...chathaiBtn, background: 'var(--ifm-color-primary-light)' }}>Login with Google</button>
          <button style={chathaiBtn} onClick={() => alert('2FA: 123456')}>2FA mock</button>
        </div>
      </section>
      <section style={chathaiCard}>
        <h2 style={{ color: 'var(--ifm-color-primary-dark)' }}>Profile</h2>
        <select value={lang} onChange={e => setLang(e.target.value)} style={{ ...inputStyle, width: 120 }}>
          <option value="th">ไทย</option>
          <option value="en">English</option>
          <option value="de">Deutsch</option>
        </select>
        <button style={chathaiBtn} onClick={() => setRtl(!rtl)}>Switch RTL</button>
        <input type="file" accept="image/*" onChange={handleAvatar} style={{ margin: '8px 0' }} />
        {avatar && <span style={{ color: 'var(--ifm-color-primary)' }}>Avatar: {avatar.name}</span>}
      </section>
      <section style={chathaiCard}>
        <h2 style={{ color: 'var(--ifm-color-primary-dark)' }}>Permissions</h2>
        <button style={chathaiBtn} onClick={() => setRole(role === 'user' ? 'admin' : 'user')}>Switch Role ({role})</button>
        {role === 'admin' && <div style={{ color: 'red', marginTop: 8 }}>Admin Only: ลบผู้ใช้, ดูข้อมูลลับ</div>}
      </section>
      <div style={{
        marginTop: 32,
        background: 'var(--ifm-color-primary)',
        color: '#fff',
        borderRadius: 8,
        padding: 16,
        fontWeight: 600,
        fontSize: 18,
        textAlign: 'center'
      }}>
        Chathai เด่น: Multi-lang/RTL, role gating, stateful flows
      </div>
      <section style={chathaiCard}>
        <h2 style={{ color: 'var(--ifm-color-primary-dark)' }}>XLSX Template Example (แยกเป็นแต่ละเคส)</h2>
        {/* 1) Login & 2FA */}
        <h3 style={{ color: 'var(--ifm-color-primary)' }}>1) Login & 2FA</h3>
        <div style={{ background:'#f8f9fa', border:'1px solid #ddd', borderRadius:8, overflow:'hidden', fontFamily:'monospace', marginBottom:12 }}>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(8, 1fr)', background:'var(--ifm-color-primary)', color:'#fff', fontWeight:700 }}>
            {['TestScenario(des)','Test case(IT)','Describe','only','hook','command','value/target','chaining?'].map((h,i)=>(
              <div key={i} style={{ padding:'8px 10px', borderRight:'1px solid rgba(255,255,255,.2)' }}>{h}</div>
            ))}
          </div>
          {[
            ['Account','Login success','','','','visit','/account',''],
            ['Account','Login success','','','','get','input[placeholder="Email"]',''],
            ['Account','Login success','','','','type','user@chathai.dev','YES'],
            ['Account','Login success','','','','get','input[placeholder="Password"]',''],
            ['Account','Login success','','','','type','pass123','YES'],
            ['Account','Login success','','','','click','button:contains("Login")','YES'],
            ['Account','2FA mock','แสดงรหัส 2FA','','','click','button:contains("2FA mock")','']
          ].map((row,ri)=> (
            <div key={ri} style={{ display:'grid', gridTemplateColumns:'repeat(8, 1fr)', borderTop:'1px solid #eee', background: ri%2? '#fff':'#fbfbfb' }}>
              {row.map((c,ci)=> (<div key={ci} style={{ padding:'8px 10px', borderRight:'1px solid #eee' }}>{c}</div>))}
            </div>
          ))}
        </div>

        {/* 2) Multi-language & RTL */}
        <h3 style={{ color: 'var(--ifm-color-primary)' }}>2) Multi-language & RTL</h3>
        <div style={{ background:'#f8f9fa', border:'1px solid #ddd', borderRadius:8, overflow:'hidden', fontFamily:'monospace', marginBottom:12 }}>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(8, 1fr)', background:'var(--ifm-color-primary)', color:'#fff', fontWeight:700 }}>
            {['TestScenario(des)','Test case(IT)','Describe','only','hook','command','value/target','chaining?'].map((h,i)=>(
              <div key={i} style={{ padding:'8px 10px', borderRight:'1px solid rgba(255,255,255,.2)' }}>{h}</div>
            ))}
          </div>
          {[
            ['Account','Switch language','','','','get','select',''],
            ['Account','Switch language','','','','select','de','YES'],
            ['Account','Toggle RTL','','','','click','button:contains("Switch RTL")','']
          ].map((row,ri)=> (
            <div key={ri} style={{ display:'grid', gridTemplateColumns:'repeat(8, 1fr)', borderTop:'1px solid #eee', background: ri%2? '#fff':'#fbfbfb' }}>
              {row.map((c,ci)=> (<div key={ci} style={{ padding:'8px 10px', borderRight:'1px solid #eee' }}>{c}</div>))}
            </div>
          ))}
        </div>

        {/* 3) Role-based */}
        <h3 style={{ color: 'var(--ifm-color-primary)' }}>3) Role-based</h3>
        <div style={{ background:'#f8f9fa', border:'1px solid #ddd', borderRadius:8, overflow:'hidden', fontFamily:'monospace' }}>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(8, 1fr)', background:'var(--ifm-color-primary)', color:'#fff', fontWeight:700 }}>
            {['TestScenario(des)','Test case(IT)','Describe','only','hook','command','value/target','chaining?'].map((h,i)=>(
              <div key={i} style={{ padding:'8px 10px', borderRight:'1px solid rgba(255,255,255,.2)' }}>{h}</div>
            ))}
          </div>
          {[
            ['Account','Switch role to admin','','','','click','button:contains("Switch Role")','']
          ].map((row,ri)=> (
            <div key={ri} style={{ display:'grid', gridTemplateColumns:'repeat(8, 1fr)', borderTop:'1px solid #eee', background: ri%2? '#fff':'#fbfbfb' }}>
              {row.map((c,ci)=> (<div key={ci} style={{ padding:'8px 10px', borderRight:'1px solid #eee' }}>{c}</div>))}
            </div>
          ))}
        </div>
        <div style={{ marginTop: 8, color: '#666' }}>หมายเหตุ: ตัวอย่างนี้ครอบคลุม login, 2FA, multi-language/RTL และสลับ role</div>
      </section>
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