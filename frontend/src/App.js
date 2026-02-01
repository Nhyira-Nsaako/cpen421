import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Inventory from "./pages/Inventory";
import AddEditItem from "./pages/AddEditItem";
import Navbar from "./components/Navbar";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/inventory" element={<Inventory />} />
        <Route path="/add" element={<AddEditItem />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
