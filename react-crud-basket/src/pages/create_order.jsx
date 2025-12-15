import { useState } from "react";
import { api } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function CreateOrder() {
  const [product, setProduct] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();

    api.post("/orders", {
      product,
      price: Number(price),
      quantity: Number(quantity)
    }).then(() => navigate("/"));
  };

  return (
    <form onSubmit={submit}>
      <h2>Новый заказ</h2>

      <input placeholder="Товар" onChange={e => setProduct(e.target.value)} />
      <input placeholder="Цена" onChange={e => setPrice(e.target.value)} />
      <input placeholder="Количество" onChange={e => setQuantity(e.target.value)} />

      <button>Создать</button>
    </form>
  );
}
