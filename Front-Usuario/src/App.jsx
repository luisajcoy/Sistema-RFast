import "./App.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Registro from "./components/Registro";
import Login from "./components/Login";
import Perfil from "./components/Perfil";
import CaptchaComponent from "./components/CaptchaComponent";
import Header from "./components/Header";
import Ordenes from "./components/Ordenes";
import Detalle from "./components/Detalle";

function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/perfil" element={<Perfil />} />
          <Route path="/ordenes" element={<Ordenes />} />
          <Route path="/detalle/:numeroOrden" element={<Detalle />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
