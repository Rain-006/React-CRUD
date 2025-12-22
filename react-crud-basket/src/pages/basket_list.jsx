import { useEffect, useState } from "react";
import { api } from "../services/api";
import { Link } from "react-router-dom";
import "../styles/Basket.css";


export default function BasketList() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get("/orders").then(res => setOrders(res.data));
  }, []);

  const deleteOrder = (id) => {
    api.delete(`/orders/${id}`).then(() => {
      setOrders(orders.filter(o => o.id !== id));
    });
  };

  return (
    <div>
      <h2>Корзина</h2>
      <Link to="/create">➕ Новый заказ</Link>

      <ul>
        {orders.map(order => (
          <li key={order.id}>
            {order.product} — {order.price}$  
            <Link to={`/order/${order.id}`}> 🔍</Link>
            <Link to={`/update/${order.id}`}> ✏️</Link>
            <button onClick={() => deleteOrder(order.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
