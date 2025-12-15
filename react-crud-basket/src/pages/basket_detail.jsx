import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { api } from "../services/api";

export default function BasketDetail() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    api.get(`/orders/${id}`).then(res => setOrder(res.data));
  }, [id]);

  if (!order) return <p>Загрузка...</p>;

  return (
    <div>
      <h2>Детали заказа</h2>
      <p>Товар: {order.product}</p>
      <p>Цена: {order.price}</p>
      <p>Количество: {order.quantity}</p>
    </div>
  );
}
