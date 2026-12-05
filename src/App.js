import { Routes, Route, Link } from 'react-router-dom';
import ProductList from './ProductList';

import ProductPage from './ProductPage';
import { useEffect, useState } from 'react';

import Auth from './Auth';
import Reg from './Reg';
import AddProduct from './AddProduct';

function App() {
  const [cart, setCart] = useState([]);
  const savePhones = JSON.parse(localStorage.getItem("cart")) || [];

  const addToCart = (phone) => {
    setCart([...cart, phone]);
    console.log(cart);
  };

  useEffect(() => {
    if (cart.length > 0) {
      localStorage.setItem("cart", JSON.stringify(cart));
    }
  }, [cart]);

  return (
    <div className="App">
      <header>
        <div className="logo"></div>
        <div className="navigation">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/auth">Auth</Link>
          <Link to="/addproduct">Добавить товар</Link>
        </div>
        <div className="bts_header"></div>
      </header>
      
      <main>
        <Routes>
          <Route path="/" element={<ProductList addToCart={addToCart} />} />
 
          <Route path="/product/:id" element={<ProductPage />} />
      
          <Route path="/auth" element={<Auth />} />
          <Route path="/reg" element={<Reg />} />
          <Route path="/addproduct" element={<AddProduct />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;