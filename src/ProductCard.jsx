import { useNavigate } from "react-router";


export default function ProductCard({ item, onAdd }) {
  const navigate = useNavigate(); 

  function goToDetail() {
    navigate(`/product/${item.id}`);
  }

  return (
    <div className="card">

      
      <div className="card-content" onClick={goToDetail}>
        <img src={item.thumbnail} alt={item.title} />
        <h3>{item.title}</h3>
        <p className="price">${item.price}</p>
      </div>

      <button className="btn-gray" onClick={goToDetail}>Характеристики</button>
      <button className="btn-green" onClick={() => onAdd(item)}>В корзину</button>

    </div>
  );
}
