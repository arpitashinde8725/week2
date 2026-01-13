import React from "react";
import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    id: "",
    name: "",
    quantity: "",
    price: ""
  });

  const API = "http://localhost:3001/products";

  useEffect(() => {
    axios.get(API).then(res => setProducts(res.data));
  }, []);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addProduct = () => {
    axios.post(API, form).then(() => {
      axios.get(API).then(res => setProducts(res.data));
      setForm({ id: "", name: "", quantity: "", price: "" });
    });
  };

  const editProduct = p => {
    setForm(p);
  };

  const updateProduct = () => {
    axios.put(`${API}/${form.id}`, form).then(() => {
      axios.get(API).then(res => setProducts(res.data));
      setForm({ id: "", name: "", quantity: "", price: "" });
    });
  };

  const deleteProduct = id => {
    axios.delete(`${API}/${id}`).then(() => {
      setProducts(products.filter(p => p.id !== id));
    });
  };

  return (
    <div>
      <input name="id" placeholder="ID" value={form.id} onChange={handleChange} />
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
      <input name="quantity" placeholder="Quantity" value={form.quantity} onChange={handleChange} />
      <input name="price" placeholder="Price" value={form.price} onChange={handleChange} />

      <button onClick={addProduct}>Add</button>
      <button onClick={updateProduct}>Update</button>

      <table border="1">
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Qty</th><th>Price</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.quantity}</td>
              <td>{p.price}</td>
              <td>
                <button onClick={() => editProduct(p)}>Edit</button>
                <button onClick={() => deleteProduct(p.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;