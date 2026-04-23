import { useState, useEffect } from "react";
import { Routes, Route, Link } from "react-router";
import ProductCard from "./ProductCard";
import ProductDetail from "./ProductDetail";
import LoginPage from "./LoginPage";
import AboutPage from "./AboutPage";
import AdminPage from "./AdminPage";
import AdminLoginPage from "./AdminLoginPage";
import "./index.css";

export default function App() {
  
  const [products, setProducts] = useState([]);

  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("cart") || "[]"));
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("user") || "null"));
  const [adminUser, setAdminUser] = useState(() => JSON.parse(localStorage.getItem("adminUser") || "null"));

  const [fullName, setFullName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvc, setCvc] = useState("");

 
  useEffect(() => {
    fetch("https://dummyjson.com/products/category/laptops")
      .then(r => r.json())
      .then(d => setProducts(d.products));
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  
  function addProduct(product) {
    setProducts(prev => [product, ...prev]);
  }

  function updateProduct(id, changes) {
    setProducts(prev =>
      prev.map(p => p.id === id ? { ...p, ...changes } : p)
    );
  }

  function deleteProduct(id) {
    setProducts(prev => prev.filter(p => p.id !== id));
  }


  function addToCart(item) {
    setCart(prev => {
      const exists = prev.find(x => x.id === item.id);
      if (exists) return prev.map(x => x.id === item.id ? { ...x, qty: x.qty + 1 } : x);
      return [...prev, { ...item, qty: 1 }];
    });
  }

  function removeOne(id) {
    setCart(prev =>
      prev.map(x => x.id === id ? { ...x, qty: x.qty - 1 } : x).filter(x => x.qty > 0)
    );
  }

  function clearCart() {
    setCart([]);
    setFullName(""); setCardNumber(""); setExpiryDate(""); setCvc("");
  }

  async function handleOrder(e) {
    e.preventDefault();
    await fetch("https://dummyjson.com/carts/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: user?.id || 1,
        products: cart.map(x => ({ id: x.id, quantity: x.qty }))
      }),
    });
    alert(`Оплата прошла успешно! Спасибо, ${fullName}.`);
    clearCart();
  }

  function login(data) { setUser(data); localStorage.setItem("user", JSON.stringify(data)); }
  function logout() { setUser(null); localStorage.removeItem("user"); }
  function adminLogin(data) { setAdminUser(data); localStorage.setItem("adminUser", JSON.stringify(data)); }
  function adminLogout() { setAdminUser(null); localStorage.removeItem("adminUser"); }

  const total = cart.reduce((s, x) => s + x.price * x.qty, 0);
  const count = cart.reduce((s, x) => s + x.qty, 0);

  return (
    <div className="container">
      <nav className="navbar">
        <div className="logo">Чурхан Шоп</div>
        <div className="nav-links">
          <Link to="/">Каталог</Link>
          <Link to="/about">О нас</Link>
          <Link to="/cart">Корзина ({count})</Link>
          {user
            ? <span className="nav-user" onClick={logout}>{user.firstName} (Выйти)</span>
            : <Link to="/login">Войти</Link>
          }
        </div>
      </nav>

      <Routes>
        <Route path="/" element={
          <div className="grid">
            {products.map(p => (
              <ProductCard key={p.id} item={p} onAdd={addToCart} />
            ))}
          </div>
        } />

        <Route path="/product/:id" element={<ProductDetail products={products} onAdd={addToCart} />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/login" element={<LoginPage onLogin={login} />} />

        
        <Route path="/admin" element={
          adminUser
            ? <AdminPage
                products={products}
                onAdd={addProduct}
                onUpdate={updateProduct}
                onDelete={deleteProduct}
                adminUser={adminUser}
                onAdminLogout={adminLogout}
              />
            : <AdminLoginPage onAdminLogin={adminLogin} />
        } />

        <Route path="/cart" element={
          <div className="page">
            <h2>Ваша корзина</h2>
            {cart.length === 0 ? <p>Пока пусто</p> : (
              <>
                {cart.map(item => (
                  <div key={item.id} className="cart-item">
                    <span className="cart-title">{item.title}</span>
                    <b className="cart-price">${(item.price * item.qty).toFixed(2)}</b>
                    <div className="cart-controls">
                      <button className="qty-btn" onClick={() => removeOne(item.id)}>−</button>
                      <span>{item.qty}</span>
                      <button className="qty-btn" onClick={() => addToCart(item)}>+</button>
                    </div>
                  </div>
                ))}
                <h3>Итого: ${total.toFixed(2)}</h3>
                <form className="order-form" onSubmit={handleOrder}>
                  <input placeholder="Полное имя" value={fullName} onChange={e => setFullName(e.target.value)} required />
                  <input placeholder="Номер карты" value={cardNumber} maxLength="16" onChange={e => setCardNumber(e.target.value)} required />
                  <div className="card-row">
                    <input placeholder="ММ/ГГ" value={expiryDate} onChange={e => setExpiryDate(e.target.value)} maxLength="5" required />
                    <input type="password" placeholder="CVC" value={cvc} onChange={e => setCvc(e.target.value)} maxLength="3" required />
                  </div>
                  <button type="submit" className="btn-green">Оплатить</button>
                  <button type="button" className="btn-red" onClick={clearCart}>Очистить</button>
                </form>
              </>
            )}
          </div>
        } />
      </Routes>
    </div>
  );
}
