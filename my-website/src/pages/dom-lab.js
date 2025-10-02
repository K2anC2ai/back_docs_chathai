import React, { useState } from 'react';

function getRandomId() {
  return 'id-' + Math.random().toString(36).slice(2, 8);
}

const chathaiCard = {
  border: '1.5px solid var(--ifm-color-primary)',
  borderRadius: 12,
  padding: 16,
  background: 'var(--ifm-color-primary-lightest)',
  boxShadow: '0 2px 8px #e07a2a22',
  marginBottom: 16,
  maxWidth: 600,
};

export default function DomLabDemo() {
  const [dynamicId] = useState(getRandomId());

  return (
    <main style={{ fontFamily: 'Prompt, sans-serif', background: 'var(--ifm-color-primary-lightest)', minHeight: '100vh', padding: 24 }}>
      <h1 style={{ color: 'var(--ifm-color-primary)', fontWeight: 800, fontSize: 36, marginBottom: 8 }}>DOM Torture Lab</h1>
      <div style={{ color: 'var(--ifm-color-primary-dark)', marginBottom: 24 }}>Chathai Framework Showcase</div>
      <section style={chathaiCard}>
        <h2 style={{ color: 'var(--ifm-color-primary-dark)' }}>Dynamic IDs</h2>
        <div id={dynamicId} style={{ padding: 8, background: '#fff', borderRadius: 6, marginBottom: 8 }}>
          Element with random id: <b style={{ color: 'var(--ifm-color-primary)' }}>{dynamicId}</b>
        </div>
      </section>
      <section style={chathaiCard}>
        <h2 style={{ color: 'var(--ifm-color-primary-dark)' }}>Shadow DOM & iFrames</h2>
        <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
          {/* Shadow DOM mock */}
          <span style={{ border: '1.5px dashed var(--ifm-color-primary)', padding: 8, borderRadius: 6, background: '#fff' }}>
            Shadow DOM Component
          </span>
          {/* iFrame mock */}
          <iframe
            title="Mock iFrame"
            srcDoc="<button style='background:#e07a2a;color:#fff;border:none;border-radius:6px;padding:6px 16px;font-weight:600;'>iFrame Button</button>"
            style={{ width: 200, height: 50, border: '1.5px solid var(--ifm-color-primary)', borderRadius: 6, background: '#fff' }}
          />
        </div>
      </section>
      <section style={chathaiCard}>
        <h2 style={{ color: 'var(--ifm-color-primary-dark)' }}>Virtual List</h2>
        <div style={{ height: 80, overflow: 'auto', border: '1px solid #ccc', borderRadius: 6, background: '#fff' }}>
          {[...Array(100)].map((_, i) => <div key={i} style={{ padding: 4 }}>Item {i + 1}</div>)}
        </div>
      </section>
      <section style={chathaiCard}>
        <h2 style={{ color: 'var(--ifm-color-primary-dark)' }}>Canvas-based Button</h2>
        <canvas
          width={140}
          height={44}
          style={{ border: '1.5px solid var(--ifm-color-primary)', borderRadius: 6, background: '#fff', marginBottom: 8 }}
          ref={el => {
            if (el) {
              const ctx = el.getContext('2d');
              ctx.clearRect(0, 0, 140, 44);
              ctx.fillStyle = '#e07a2a';
              ctx.fillRect(15, 12, 110, 22);
              ctx.fillStyle = '#fff';
              ctx.font = '16px sans-serif';
              ctx.fillText('Click Me', 40, 28);
            }
          }}
          onClick={() => alert('Canvas Button Clicked!')}
        />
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
        Chathai เด่น: Selector strategy, data-testid mapping, fallback
      </div>
      <section style={chathaiCard}>
        <h2 style={{ color: 'var(--ifm-color-primary-dark)' }}>XLSX Template Example (แยกเป็นแต่ละเคส)</h2>

        {/* 1) Dynamic ID with data-testid fallback */}
        <h3 style={{ color: 'var(--ifm-color-primary)' }}>1) Dynamic ID (ใช้ data-testid)</h3>
        <div style={{ background:'#f8f9fa', border:'1px solid #ddd', borderRadius:8, overflow:'hidden', fontFamily:'monospace', marginBottom:12 }}>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(8, 1fr)', background:'var(--ifm-color-primary)', color:'#fff', fontWeight:700 }}>
            {['TestScenario(des)','Test case(IT)','Describe','only','hook','command','value/target','chaining?'].map((h,i)=>(
              <div key={i} style={{ padding:'8px 10px', borderRight:'1px solid rgba(255,255,255,.2)' }}>{h}</div>
            ))}
          </div>
          {[
            ['DOM Lab','Dynamic element select','ใช้ data-testid แทน id ที่สุ่ม','','','get','[data-testid="dyn"]','']
          ].map((row,ri)=> (
            <div key={ri} style={{ display:'grid', gridTemplateColumns:'repeat(8, 1fr)', borderTop:'1px solid #eee', background: ri%2? '#fff':'#fbfbfb' }}>
              {row.map((c,ci)=> (<div key={ci} style={{ padding:'8px 10px', borderRight:'1px solid #eee' }}>{c}</div>))}
            </div>
          ))}
        </div>

        {/* 2) Shadow DOM / iFrame */}
        <h3 style={{ color: 'var(--ifm-color-primary)' }}>2) Shadow DOM & iFrame</h3>
        <div style={{ background:'#f8f9fa', border:'1px solid #ddd', borderRadius:8, overflow:'hidden', fontFamily:'monospace', marginBottom:12 }}>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(8, 1fr)', background:'var(--ifm-color-primary)', color:'#fff', fontWeight:700 }}>
            {['TestScenario(des)','Test case(IT)','Describe','only','hook','command','value/target','chaining?'].map((h,i)=>(
              <div key={i} style={{ padding:'8px 10px', borderRight:'1px solid rgba(255,255,255,.2)' }}>{h}</div>
            ))}
          </div>
          {[
            ['DOM Lab','iFrame button click','เข้าถึงปุ่มใน iFrame ด้วย within','','','get','iframe:contains("Mock iFrame")',''],
            ['DOM Lab','iFrame button click','','','','within','button:contains("iFrame Button")',''],
            ['DOM Lab','iFrame button click','','','','click','', 'YES']
          ].map((row,ri)=> (
            <div key={ri} style={{ display:'grid', gridTemplateColumns:'repeat(8, 1fr)', borderTop:'1px solid #eee', background: ri%2? '#fff':'#fbfbfb' }}>
              {row.map((c,ci)=> (<div key={ci} style={{ padding:'8px 10px', borderRight:'1px solid #eee' }}>{c}</div>))}
            </div>
          ))}
        </div>

        {/* 3) Virtual List */}
        <h3 style={{ color: 'var(--ifm-color-primary)' }}>3) Virtual List</h3>
        <div style={{ background:'#f8f9fa', border:'1px solid #ddd', borderRadius:8, overflow:'hidden', fontFamily:'monospace' }}>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(8, 1fr)', background:'var(--ifm-color-primary)', color:'#fff', fontWeight:700 }}>
            {['TestScenario(des)','Test case(IT)','Describe','only','hook','command','value/target','chaining?'].map((h,i)=>(
              <div key={i} style={{ padding:'8px 10px', borderRight:'1px solid rgba(255,255,255,.2)' }}>{h}</div>
            ))}
          </div>
          {[
            ['DOM Lab','Virtual list scroll','ตรวจเลื่อนและมองเห็นรายการท้ายๆ','','','scrollTo','bottom','']
          ].map((row,ri)=> (
            <div key={ri} style={{ display:'grid', gridTemplateColumns:'repeat(8, 1fr)', borderTop:'1px solid #eee', background: ri%2? '#fff':'#fbfbfb' }}>
              {row.map((c,ci)=> (<div key={ci} style={{ padding:'8px 10px', borderRight:'1px solid #eee' }}>{c}</div>))}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}