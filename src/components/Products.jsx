import React, { useEffect, useState } from "react";
import axios from "axios";
import "./products.css";

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProduct();
  }, []);

  const fetchProduct = async () => {
    try {
      const { data } = await axios.get("https://dummyjson.com/products");
      setProducts(data.products);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  return (
    <div>
      <h1 style={{ textAlign: "center" }}> Hello World Products</h1>

      <div
        className="products"
        style={{
          display: "flex",
          flexWrap: "wrap",
          backgroundColor: "gray",
        }}
      >
        {products.map((product) => (
          <div key={product.id} className="product">
            <h2>{product.title}</h2>
            <p>{product.description}</p>
            <h3>Price: ${product.price}</h3>
            <button>Buy Now</button>
            <img src={product.thumbnail} alt={product.title} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;