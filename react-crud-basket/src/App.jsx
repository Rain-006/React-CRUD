import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import About from "./pages/About";
import Contacts from "./pages/Contacts";

import BasketList from "./pages/basket_list";
import BasketDetail from "./pages/basket_detail";
import CreateOrder from "./pages/create_order";
import UpdateOrder from "./pages/update_order";

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/about" element={<About />} />
        <Route path="/contacts" element={<Contacts />} />

        {/* CRUD защищён */}
        <Route path="/basket" element={
          <ProtectedRoute><BasketList /></ProtectedRoute>
        } />
        <Route path="/order/:id" element={
          <ProtectedRoute><BasketDetail /></ProtectedRoute>
        } />
        <Route path="/create" element={
          <ProtectedRoute><CreateOrder /></ProtectedRoute>
        } />
        <Route path="/update/:id" element={
          <ProtectedRoute><UpdateOrder /></ProtectedRoute>
        } />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
