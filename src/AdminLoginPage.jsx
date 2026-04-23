import { useState } from "react";

const ADMIN_CREDENTIALS = {
  username: "admin",
  password: "admin123",
};

export default function AdminLoginPage({ onAdminLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleLogin(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    setTimeout(() => {
      if (
        username === ADMIN_CREDENTIALS.username &&
        password === ADMIN_CREDENTIALS.password
      ) {
        onAdminLogin({ username });
      } else {
        setError("Неверный логин или пароль администратора");
      }
      setLoading(false);
    }, 500);
  }

  return (
    <div className="auth-wrap">
      <div className="auth-box admin-login-box">
        <div className="admin-login-header">
          <span className="admin-shield">🔐</span>
          <h2>Вход в панель администратора</h2>
          <p className="hint">Доступ только для авторизованных сотрудников</p>
        </div>

        <form onSubmit={handleLogin}>
          <input
            placeholder="Логин администратора"
            value={username}
            onChange={e => setUsername(e.target.value)}
            required
            autoComplete="username"
          />
          <input
            type="password"
            placeholder="Пароль"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            autoComplete="current-password"
          />
          {error && <p className="error">{error}</p>}
          <button type="submit" className="btn-green" disabled={loading}>
            {loading ? "Проверка..." : "Войти как администратор"}
          </button>
        </form>

        <p className="hint" style={{ marginTop: "16px", textAlign: "center" }}>
          Логин: <b>admin</b> · Пароль: <b>admin123</b>
        </p>
      </div>
    </div>
  );
}