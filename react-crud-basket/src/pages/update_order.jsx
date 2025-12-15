import { useEffect, useState } from "react";
import { api } from "../services/api";
import { useNavigate, useParams } from "react-router-dom";

export default function UpdateOrder() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");

  useEffect(() => {
    api.get(`/orders/${id}`).then(res => {
      setProduct(res.data.product);
      setPrice(res.data.price);
      setQuantity(res.data.quantity);
    });
  }, [id]);

  const submit = (e) => {
    e.preventDefault();

    api.put(`/orders/${id}`, {
      product,
      price,
      quantity
    }).then(() => navigate("/"));
  };

  return (
    <form onSubmit={submit}>
      <h2>Редактировать заказ</h2>

      <input value={product} onChange={e => setProduct(e.target.value)} />
      <input value={price} onChange={e => setPrice(e.target.value)} />
      <input value={quantity} onChange={e => setQuantity(e.target.value)} />

      <button>Сохранить</button>
    </form>
  );
}
