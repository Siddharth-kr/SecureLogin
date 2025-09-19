import { Routes, Route, Navigate } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Home from "./pages/Home";
import AppNavbar from "./components/AppNavbar";


function App() {
  const token = localStorage.getItem("token");

  return (
    <>
      <AppNavbar />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={token ? <Navigate to="/home" /> : <Navigate to="/login" />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={token ? <Home /> : <Navigate to="/login" />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
