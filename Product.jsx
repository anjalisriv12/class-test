import React, { useState } from "react";
import "./Product.css";

const Product = () => {
  const products = [
    { id: 1, name: "Mobile", price: 15000 },
    { id: 2, name: "Fridge", price: 10000 },
    { id: 3, name: "AC", price: 30000 }
  ];

  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);

  const handleCart = (product) => {
    if (cart.includes(product.id)) {
      setCart(cart.filter((id) => id !== product.id));
      setTotal(total - product.price);
    } else {
      setCart([...cart, product.id]);
      setTotal(total + product.price);
    }
  };

  return (
    <div className="container">
      <h2 className="heading">Product List</h2>

      <table className="product-table">
        <thead>
          <tr>
            <th>Product Name</th>
            <th>Price</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.name}</td>
              <td>{product.price}</td>
              <td>
                <button
                  className={cart.includes(product.id) ? "remove-btn" : "add-btn"}
                  onClick={() => handleCart(product)}
                >
                  {cart.includes(product.id)
                    ? "Remove from Cart"
                    : "Add to Cart"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="total-box">Total Price: {total}</div>
    </div>
  );
};

export default Product;
