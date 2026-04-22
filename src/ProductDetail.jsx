import { useParams, Link } from "react-router";

export default function ProductDetail({ products, onAdd }) {
  const { id } = useParams();
  const p = products.find(p => p.id === parseInt(id));
  if (!p) return <h2>Товар не найден</h2>;

  return (
    <div className="detail-container">
      <Link to="/" className="back-link">← Назад</Link>
      <div className="detail-content">
        <img src={p.thumbnail} alt={p.title} />
        <div className="detail-info">
          <h1>{p.title}</h1>
          <p className="detail-price">${p.price}</p>
          <p><b>Описание:</b> {p.description}</p>
          <p><b>Бренд:</b> {p.brand}</p>
          <p><b>Рейтинг:</b> ⭐ {p.rating} / 5</p>
          <button className="btn-green" onClick={() => onAdd(p)}>В корзину</button>
        </div>
      </div>
    </div>
  );
}
