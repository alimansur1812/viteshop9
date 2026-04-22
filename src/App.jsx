import { useState, useEffect } from "react";
import { Routes, Route, Link } from "react-router";
import ProductCard from "./ProductCard";
import ProductDetail from "./ProductDetail";
import LoginPage from "./LoginPage";
import AboutPage from "./AboutPage";
import "./index.css";

export default function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("cart") || "[]"));
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("user") || "null"));
  
  const [fullName, setFullName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvc, setCvc] = useState("");

  useEffect(() => {
    const load = async () => {
      const res = await fetch("https://dummyjson.com/products/category/laptops");
      const data = await res.json();
      setProducts(data.products);
    };
    load();
  }, []);

  useEffect(() => { localStorage.setItem("cart", JSON.stringify(cart)); }, [cart]);

  const addToCart = (item) =>
    setCart(prev => {
      const found = prev.find(x => x.id === item.id);
      return found
        ? prev.map(x => x.id === item.id ? { ...x, qty: x.qty + 1 } : x)
        : [...prev, { ...item, qty: 1 }];
    });

  const removeOne = (id) =>
    setCart(prev => prev.map(x => x.id === id ? { ...x, qty: x.qty - 1 } : x).filter(x => x.qty > 0));

  const clearCart = () => { 
    setCart([]); 
    setFullName(""); 
    setCardNumber(""); 
    setExpiryDate(""); 
    setCvc("");
  };

  const handleOrder = async (e) => {
    e.preventDefault();
    await fetch("https://dummyjson.com/carts/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: user?.id || 1, products: cart.map(x => ({ id: x.id, quantity: x.qty })) }),
    });
    alert(`Оплата прошла успешно! Спасибо за покупку, ${fullName}.`);
    clearCart();
  };

  const login = (data) => { setUser(data); localStorage.setItem("user", JSON.stringify(data)); };
  const logout = () => { setUser(null); localStorage.removeItem("user"); };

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
            : <Link to="/login">Войти</Link>}
        </div>
      </nav>

      <Routes>
        <Route path="/" element={
          <div className="grid">
            {products.map(p => <ProductCard key={p.id} item={p} onAdd={addToCart} />)}
          </div>
        } />

        <Route path="/product/:id" element={<ProductDetail products={products} onAdd={addToCart} />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/login" element={<LoginPage onLogin={login} />} />

        <Route path="/cart" element={
          <div className="page">
            <h2>Ваша корзина</h2>
            {cart.length === 0 ? <p>Пока пусто</p> : <>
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
                <input placeholder="Номер карты" value={cardNumber} onChange={e => setCardNumber(e.target.value)} maxLength="16" required />
                
                <div style={{ display: "flex", gap: "10px", marginBottom: "12px" }}>
                  <input placeholder="ММ/ГГ" value={expiryDate} onChange={e => setExpiryDate(e.target.value)} maxLength="5" required style={{ marginBottom: "0" }} />
                  <input type="password" placeholder="CVC (3 цифры)" value={cvc} onChange={e => setCvc(e.target.value)} maxLength="3" required style={{ marginBottom: "0" }} />
                </div>
                
                <button type="submit" className="btn-green">Оплатить</button>
                <button type="button" className="btn-red" onClick={clearCart}>Очистить</button>
              </form>
            </>}
          </div>
        } />
      </Routes>
    </div>
  );
}