import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/footer";
import Home from "./pages/home";
import Medicamentos from "./pages/medicamentos";
import Contacto from "./pages/contacto";

function App() {
  return (
    <div className="App">
      {/* Barra de navegación */}
      <Navbar />

      {/* Contenido principal con rutas */}
      <main style={{ paddingBottom: "4rem" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/medicamentos" element={<Medicamentos />} />
          <Route path="/contacto" element={<Contacto />} />
        </Routes>
      </main>

      {/* Pie de página */}
      <Footer />
    </div>
  );
}

export default App;

