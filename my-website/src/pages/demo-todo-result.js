import React, { useState } from "react";

export default function DemoTodoResult() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const handleInput = (e) => setInput(e.target.value);

  const handleAdd = (e) => {
    e.preventDefault();
    if (input.trim()) {
      setTodos([...todos, input.trim()]);
      setInput("");
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "40px auto", fontFamily: "sans-serif" }}>
      <h2>Simple Todo App Demo</h2>
      <form onSubmit={handleAdd} style={{ display: "flex", gap: 8 }}>
        <input
          name="task"
          value={input}
          onChange={handleInput}
          placeholder="Add todo..."
          style={{ flex: 1, padding: 8 }}
        />
        <button type="submit" style={{ padding: "8px 16px" }}>
          Add
        </button>
      </form>
      <ul style={{ marginTop: 24 }}>
        {todos.map((todo, idx) => (
          <li key={idx} style={{ padding: 4 }}>
            {todo}
          </li>
        ))}
      </ul>
      <div style={{ marginTop: 32, background: "#f8f8f8", padding: 16, borderRadius: 8 }}>
        <b>Demo นี้ใช้สำหรับดูผลลัพธ์ของ Test Table ที่สร้างไว้</b>
        <ul>
          <li>กรอก "Learn Cypress" แล้วกด Add</li>
          <li>จะเห็นรายการ todo แสดงด้านล่าง</li>
        </ul>
      </div>
    </div>
  );
}