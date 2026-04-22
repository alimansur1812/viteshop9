import { useState } from "react";
import { useNavigate } from "react-router";

export default function LoginPage({ onLogin }) {
  const [tab, setTab] = useState("login");
  const [form, setForm] = useState({ username: "", password: "", firstName: "", email: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true); setError("");
    const res = await fetch("https://dummyjson.com/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: form.username, password: form.password, expiresInMins: 60 }),
    });
    const data = await res.json();
    setLoading(false);
    if (data.token) { onLogin(data); navigate("/"); }
    else setError("Неверный логин или пароль");
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true); setError("");
    const res = await fetch("https://dummyjson.com/users/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ firstName: form.firstName, email: form.email, password: form.password }),
    });
    const data = await res.json();
    setLoading(false);
    if (data.id) { 
      alert("Аккаунт создан!"); 
      setTab("login"); 
    }
    else setError("Ошибка регистрации");
  };

  return (
    <div className="auth-wrap">
      <div className="auth-box">
        <div className="auth-tabs">
          <button className={tab === "login" ? "auth-tab active" : "auth-tab"} onClick={() => setTab("login")}>Войти</button>
          <button className={tab === "register" ? "auth-tab active" : "auth-tab"} onClick={() => setTab("register")}>Регистрация</button>
        </div>

        {tab === "login" ? (
          <form onSubmit={handleLogin}>
            <h2>Вход</h2>
            <input placeholder="Логин" value={form.username} onChange={e => set("username", e.target.value)} required />
            <input type="password" placeholder="Пароль" value={form.password} onChange={e => set("password", e.target.value)} required />
            {error && <p className="error">{error}</p>}
            <button type="submit" className="btn-green" disabled={loading}>{loading ? "..." : "Войти"}</button>
          </form>
        ) : (
          <form onSubmit={handleRegister}>
            <h2>Регистрация</h2>
            <input placeholder="Имя" value={form.firstName} onChange={e => set("firstName", e.target.value)} required />
            <input type="email" placeholder="Email" value={form.email} onChange={e => set("email", e.target.value)} required />
            <input type="password" placeholder="Пароль" value={form.password} onChange={e => set("password", e.target.value)} required />
            {error && <p className="error">{error}</p>}
            <button type="submit" className="btn-green" disabled={loading}>{loading ? "..." : "Зарегистрироваться"}</button>
          </form>
        )}
      </div>
    </div>
  );
}