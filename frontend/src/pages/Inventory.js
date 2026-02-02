import { useState, useEffect } from "react";
import api from "../services/api";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

function Inventory() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const response = await api.get("/products");
      setItems(response.data);
    } catch (err) {
      console.error("Failed to fetch items", err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await api.delete(`/products/${id}`);
      fetchItems();
    } catch (err) {
      console.error("Failed to delete item", err);
    }
  };

  const handleEdit = (id) => navigate(`/add?id=${id}`);

  return (
    <div className="page-card">
      <h2>Inventory</h2>
      <Link to="/add"><button className="primary">Add Item</button></Link>
      <ul className="inventory-list">
        {items.map((item) => (
          <li key={item._id}>
            <span>{item.name} - Qty: {item.quantity}</span>
            <div>
              <button className="edit-btn" onClick={() => handleEdit(item._id)}>Edit</button>
              <button className="delete-btn" onClick={() => handleDelete(item._id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Inventory;
