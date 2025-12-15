import { Routes, Route } from "react-router-dom";
import BasketList from "./pages/basket_list";
import BasketDetail from "./pages/basket_detail";
import CreateOrder from "./pages/create_order";
import UpdateOrder from "./pages/update_order";

function App() {
  return (
    <Routes>
      <Route path="/" element={<BasketList />} />
      <Route path="/order/:id" element={<BasketDetail />} />
      <Route path="/create" element={<CreateOrder />} />
      <Route path="/update/:id" element={<UpdateOrder />} />
    </Routes>
  );
}

export default App;
