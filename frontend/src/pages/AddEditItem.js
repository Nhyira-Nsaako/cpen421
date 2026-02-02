import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import api from "../services/api";
import "../App.css";

function AddEditItem() {
  const navigate = useNavigate();
  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const editId = query.get("id");

  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");

  useEffect(() => {
    if (editId) {
      fetchItem(editId);
    }
  }, [editId]);

  const fetchItem = async (id) => {
    try {
      // We will need a specific get route, or filter client side for now.
      // Ideally backend should support GET /products/:id
      // For now, let's fetch all and find (or better, implement GET /:id later)
      // Actually, let's just implement GET /:id in backend while we are at it.
      const response = await api.get(`/products/${id}`);
      setName(response.data.name);
      setQuantity(response.data.quantity);
    } catch (err) {
      console.error("Failed to fetch item", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !quantity) return;

    const data = { name, quantity };

    try {
      if (editId) {
        await api.put(`/products/${editId}`, data);
      } else {
        await api.post("/products", data);
      }
      navigate("/inventory");
    } catch (err) {
      console.error("Failed to save item", err);
    }
  };

  return (
    <div className="page-card">
      <h2>{editId ? "Edit Item" : "Add Item"}</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Item Name"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={e => setQuantity(e.target.value)}
        />
        <button type="submit" className="primary">Save</button>
      </form>
    </div>
  );
}

export default AddEditItem;
