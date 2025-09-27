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

export default function HelpdeskDemo() {
  const [role, setRole] = useState('user');
  const [ticket, setTicket] = useState({ title: '', category: '', priority: 'normal', files: [] });
  const [chat, setChat] = useState([{ from: 'agent', msg: 'สวัสดีค่ะ' }]);
  const [msg, setMsg] = useState('');
  const [search, setSearch] = useState('');

  function sendMsg() {
    if (msg) setChat([...chat, { from: role, msg }]);
    setMsg('');
  }

  function handleFile(e) {
    setTicket({ ...ticket, files: [...ticket.files, ...Array.from(e.target.files)] });
  }

  return (
    <main style={{ fontFamily: 'Prompt, sans-serif', background: 'var(--ifm-color-primary-lightest)', minHeight: '100vh', padding: 24 }}>
      <h1 style={{ color: 'var(--ifm-color-primary)', fontWeight: 800, fontSize: 36, marginBottom: 8 }}>Helpdesk/Ticketing Demo</h1>
      <div style={{ color: 'var(--ifm-color-primary-dark)', marginBottom: 24 }}>Chathai Framework Showcase</div>
      <section style={chathaiCard}>
        <h2 style={{ color: 'var(--ifm-color-primary-dark)' }}>Create Ticket</h2>
        <input
          placeholder="Title"
          value={ticket.title}
          onChange={e => setTicket({ ...ticket, title: e.target.value })}
          style={{ ...inputStyle }}
        />
        <input
          placeholder="Category"
          value={ticket.category}
          onChange={e => setTicket({ ...ticket, category: e.target.value })}
          style={{ ...inputStyle }}
        />
        <select
          value={ticket.priority}
          onChange={e => setTicket({ ...ticket, priority: e.target.value })}
          style={{ ...inputStyle }}
        >
          <option value="normal">Normal</option>
          <option value="urgent">Urgent</option>
        </select>
        <input type="file" multiple onChange={handleFile} style={{ margin: '8px 0' }} />
        <div style={{ color: 'var(--ifm-color-primary)' }}>
          ไฟล์แนบ: {ticket.files.map(f => f.name).join(', ')}
        </div>
        <textarea placeholder="รายละเอียด (rich text mock)" style={{ ...inputStyle, height: 60 }} />
      </section>
      <section style={chathaiCard}>
        <h2 style={{ color: 'var(--ifm-color-primary-dark)' }}>Agent/Staff Chat (real-time mock)</h2>
        <div style={{ border: '1px solid #ccc', height: 100, overflow: 'auto', marginBottom: 8, background: '#fff', borderRadius: 6, padding: 8 }}>
          {chat.map((c, i) => <div key={i}><b style={{ color: c.from === 'agent' ? 'var(--ifm-color-primary)' : '#333' }}>{c.from}:</b> {c.msg}</div>)}
        </div>
        <input
          value={msg}
          onChange={e => setMsg(e.target.value)}
          placeholder="ข้อความ"
          style={{ ...inputStyle, width: 200 }}
        />
        <button style={chathaiBtn} onClick={sendMsg}>ส่ง</button>
        <button style={{ ...chathaiBtn, background: 'var(--ifm-color-primary-light)' }} onClick={() => setRole(role === 'user' ? 'staff' : 'user')}>
          สลับบทบาท ({role})
        </button>
      </section>
      <section style={chathaiCard}>
        <h2 style={{ color: 'var(--ifm-color-primary-dark)' }}>Search/Filters</h2>
        <input
          placeholder="ค้นหา (emoji, special char, debounce mock)"
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ ...inputStyle }}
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
        Chathai เด่น: API+UI assertions, WebSocket, Role-based, Edge inputs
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