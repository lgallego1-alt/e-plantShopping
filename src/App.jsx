import { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";

function App() {
  const [cart, setCart] = useState([]);
  return (
    <BrowserRouter basename="/e-plantShopping">
    <nav className="navbar">
     <Link to="/">🏠 Inicio</Link>
     <Link to="/products">🌱 Plantas</Link>
     <Link to="/cart">🛒 Carrito ({cart.reduce((sum, plant) => sum + plant.quantity, 0)})</Link>
</nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
         path="/products"
         element={<Products cart={cart} setCart={setCart} />}
        />
        <Route
         path="/cart"
         element={<Cart cart={cart} setCart={setCart} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;