import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

function Inventory() {
  const navigate = useNavigate();
  const [items, setItems] = useState([
    { id: 1, name: "Laptop", quantity: 5 },
    { id: 2, name: "Mouse", quantity: 20 },
  ]);

  const handleDelete = (id) => setItems(items.filter(i => i.id !== id));
  const handleEdit = (id) => navigate(`/add?id=${id}`);

  return (
    <div className="page-card">
      <h2>Inventory</h2>
      <Link to="/add"><button className="primary">Add Item</button></Link>
      <ul className="inventory-list">
        {items.map((item, index) => (
          <li key={item.id}>
            <span>{item.name} - Qty: {item.quantity}</span>
            <div>
              <button className="edit-btn" onClick={() => handleEdit(item.id)}>Edit</button>
              <button className="delete-btn" onClick={() => handleDelete(item.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Inventory;
