import { useState } from "react";

export default function AdminPage({ products, onAdd, onUpdate, onDelete, adminUser, onAdminLogout }) {
  const [newTitle, setNewTitle] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newBrand, setNewBrand] = useState("");
  const [adding, setAdding] = useState(false);

  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editPrice, setEditPrice] = useState("");

  async function handleAdd(e) {
    e.preventDefault();
    setAdding(true);
    const res = await fetch("https://dummyjson.com/products/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: newTitle,
        price: parseFloat(newPrice),
        brand: newBrand,
        category: "laptops",
        thumbnail: "https://cdn-icons-png.flaticon.com/512/689/689396.png",
      }),
    });
    const data = await res.json();
    onAdd({ ...data, id: Date.now() }); 
    setNewTitle(""); setNewPrice(""); setNewBrand("");
    setAdding(false);
  }

  async function handleDelete(id) {
    if (!confirm("Удалить этот товар?")) return;
    await fetch(`https://dummyjson.com/products/${id}`, { method: "DELETE" });
    onDelete(id); 
  }

  function startEdit(p) {
    setEditId(p.id);
    setEditTitle(p.title);
    setEditPrice(p.price);
  }

  async function handleSave(id) {
    await fetch(`https://dummyjson.com/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: editTitle, price: parseFloat(editPrice) }),
    });
    onUpdate(id, { title: editTitle, price: parseFloat(editPrice) });
    setEditId(null);
  }

  return (
    <div className="page">
      {/* Шапка */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
        <div>
          <h2 style={{ margin: 0 }}>Панель администратора</h2>
          <p style={{ margin: "4px 0 0", color: "#888", fontSize: "13px" }}>
            Вошли как: <b>{adminUser?.username}</b>
          </p>
        </div>
        <button className="btn-red" style={{ width: "auto", padding: "8px 16px" }} onClick={onAdminLogout}>
          Выйти
        </button>
      </div>

    
      <div style={{ background: "#f9f9f9", border: "1px solid #e0e0e0", borderRadius: "12px", padding: "20px", marginBottom: "24px" }}>
        <h3 style={{ margin: "0 0 14px" }}>➕ Добавить товар</h3>
        <form onSubmit={handleAdd} style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <input
            placeholder="Название"
            value={newTitle}
            onChange={e => setNewTitle(e.target.value)}
            required
            style={inputStyle}
          />
          <input
            placeholder="Бренд"
            value={newBrand}
            onChange={e => setNewBrand(e.target.value)}
            style={{ ...inputStyle, flex: "1", minWidth: "120px" }}
          />
          <input
            placeholder="Цена $"
            type="number"
            min="0"
            value={newPrice}
            onChange={e => setNewPrice(e.target.value)}
            required
            style={{ ...inputStyle, flex: "0 0 110px" }}
          />
          <button type="submit" className="btn-green" disabled={adding}
            style={{ width: "auto", padding: "10px 20px" }}>
            {adding ? "Добавляю..." : "Добавить"}
          </button>
        </form>
      </div>

      
      <h3 style={{ marginBottom: "12px" }}>📦 Товары в каталоге: {products.length}</h3>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
          <thead>
            <tr style={{ background: "#1a1a1a", color: "white" }}>
              {["Фото", "Название", "Бренд", "Цена", "Действия"].map(h => (
                <th key={h} style={{ padding: "10px 12px", textAlign: "left", whiteSpace: "nowrap" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {products.map((p, i) => (
              <tr key={p.id} style={{ background: i % 2 === 0 ? "#fafafa" : "white", borderBottom: "1px solid #eee" }}>
                <td style={{ padding: "8px 12px" }}>
                  <img
                    src={p.thumbnail}
                    alt=""
                    style={{ width: "48px", height: "36px", objectFit: "contain", borderRadius: "4px" }}
                    onError={e => e.target.src = "https://cdn-icons-png.flaticon.com/512/689/689396.png"}
                  />
                </td>

                <td style={{ padding: "8px 12px", maxWidth: "220px" }}>
                  {editId === p.id
                    ? <input value={editTitle} onChange={e => setEditTitle(e.target.value)}
                        style={{ padding: "6px 10px", border: "1.5px solid #27ae60", borderRadius: "6px", width: "100%", fontSize: "14px" }} />
                    : p.title}
                </td>

                <td style={{ padding: "8px 12px", color: "#666" }}>{p.brand || "—"}</td>

                <td style={{ padding: "8px 12px", fontWeight: "700", color: "#27ae60" }}>
                  {editId === p.id
                    ? <input type="number" value={editPrice} onChange={e => setEditPrice(e.target.value)}
                        style={{ padding: "6px 10px", border: "1.5px solid #27ae60", borderRadius: "6px", width: "90px", fontSize: "14px" }} />
                    : `$${p.price}`}
                </td>

                <td style={{ padding: "8px 12px", whiteSpace: "nowrap" }}>
                  {editId === p.id ? (
                    <>
                      <button onClick={() => handleSave(p.id)} style={btnSave}>✓ Сохранить</button>
                      <button onClick={() => setEditId(null)} style={btnCancel}>✕ Отмена</button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => startEdit(p)} style={btnEdit}>✏️ Изменить</button>
                      <button onClick={() => handleDelete(p.id)} style={btnDel}>🗑 Удалить</button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p style={{ marginTop: "16px", color: "#aaa", fontSize: "12px" }}>
        * Изменения видны в каталоге сразу. После перезагрузки страницы сбрасываются (DummyJSON не сохраняет данные).
      </p>
    </div>
  );
}

const inputStyle = { flex: "2", minWidth: "180px", padding: "10px 12px", border: "1px solid #ddd", borderRadius: "8px", fontSize: "14px" };
const btnEdit   = { marginRight: "6px", padding: "5px 10px", background: "#3498db", color: "white", border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "12px" };
const btnDel    = { padding: "5px 10px", background: "#e74c3c", color: "white", border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "12px" };
const btnSave   = { marginRight: "6px", padding: "5px 10px", background: "#27ae60", color: "white", border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "12px" };
const btnCancel = { padding: "5px 10px", background: "#999", color: "white", border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "12px" };
