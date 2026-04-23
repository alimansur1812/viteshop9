
import { useState } from "react";
import { useNavigate, Link } from "react-router";

export default function LoginPage({ onLogin }) {
  
  const [tab, setTab] = useState("login");

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("https://dummyjson.com/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password, expiresInMins: 60 }),
    });

    const data = await res.json();
    setLoading(false);

    if (data.token) {
      onLogin(data);
      navigate("/");
    } else {
      setError("Неверный логин или пароль");
    }
  }

  async function handleRegister(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("https://dummyjson.com/users/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ firstName, email, password }),
    });

    const data = await res.json();
    setLoading(false);

    if (data.id) {
      alert("Аккаунт создан!");
      setTab("login");
    } else {
      setError("Ошибка регистрации");
    }
  }

  return (
    <div className="auth-wrap">
      <div className="auth-box">

        <div className="auth-tabs">
          <button
            className={tab === "login" ? "auth-tab active" : "auth-tab"}
            onClick={() => setTab("login")}
          >
            Войти
          </button>
          <button
            className={tab === "register" ? "auth-tab active" : "auth-tab"}
            onClick={() => setTab("register")}
          >
            Регистрация
          </button>
        </div>

        {tab === "login" && (
          <form onSubmit={handleLogin}>
            <h2>Вход</h2>
            <input
              placeholder="Логин"
              value={username}
              onChange={e => setUsername(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Пароль"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
            {error && <p className="error">{error}</p>}
            <button type="submit" className="btn-green" disabled={loading}>
              {loading ? "..." : "Войти"}
            </button>
          </form>
        )}

        {tab === "register" && (
          <form onSubmit={handleRegister}>
            <h2>Регистрация</h2>
            <input
              placeholder="Имя"
              value={firstName}
              onChange={e => setFirstName(e.target.value)}
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Пароль"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
            {error && <p className="error">{error}</p>}
            <button type="submit" className="btn-green" disabled={loading}>
              {loading ? "..." : "Зарегистрироваться"}
            </button>
          </form>
        )}


        <div style={{ marginTop: "20px", textAlign: "center", borderTop: "1px solid #eee", paddingTop: "14px" }}>
          <Link
            to="/admin"
            style={{ color: "#aaa", fontSize: "12px", textDecoration: "none" }}
            onMouseEnter={e => e.target.style.color = "#27ae60"}
            onMouseLeave={e => e.target.style.color = "#aaa"}
          >
            Вход для администраторов →
          </Link>
        </div>

      </div>
    </div>
  );
}

