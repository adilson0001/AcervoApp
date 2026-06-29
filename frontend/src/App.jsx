import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/LoginPage";
import Cadastro from "./pages/CadastroPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />

      <Route path="/login" element={<Login />} />

      <Route path="/cadastro" element={<Cadastro />} />
    </Routes>
  );
}

export default App;