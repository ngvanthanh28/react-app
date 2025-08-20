import React, { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import ProductList from "./components/ProductList";
import ProductDetail from "./components/ProductDetail";
import Login from "./components/Login";
import  Cart  from "./components/Cart";
function App() {
  const [products, setProducts] = useState([]);

  const fetchData = async () => {
    try {
      const response = await axios.get("https://fakestoreapi.com/products");
      setProducts(response.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
   
      <Routes>
        <Route path="/" element={<Login/>}/>
        <Route path="/home" element={<ProductList products={products}/>} />
        <Route path="/:id" element={<ProductDetail products={products} />} />
        <Route path="*" element={<h1>404 Not Found</h1>} />
      </Routes>
    
  );
}

export default App;

