import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../App.css";

function AddEditItem() {
  const navigate = useNavigate();
  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const editId = query.get("id");

  const [items, setItems] = useState([
    { id: 1, name: "Laptop", quantity: 5 },
    { id: 2, name: "Mouse", quantity: 20 },
  ]);

  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");

  useEffect(() => {
    if (editId) {
      const item = items.find(i => i.id === parseInt(editId));
      if (item) {
        setName(item.name);
        setQuantity(item.quantity);
      }
    }
  }, [editId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !quantity) return;

    if (editId) {
      setItems(items.map(i => i.id === parseInt(editId) ? { ...i, name, quantity } : i));
    } else {
      setItems([...items, { id: Date.now(), name, quantity }]);
    }

    navigate("/inventory");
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
