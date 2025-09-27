import React from "react";
import farmaciaImg from "../assets/farmacia.jpg.png";
import medicamentosImg from "../assets/medicamentos.jpg";
import "./home.css";

function Home() {
  return (
    <div className="home-container">
      <h1>¡Bienvenidos a Farmacias App!</h1>
     
      <p> 🌟Su salud es nuestra prioridad. Encuentre medicamentos y productos de calidad.</p>
      <section id="servicios" className="section"> <h2>🔹 Nuestros Servicios</h2> 
       💊 Dispensación de medicamentos. 
       🩺 Asesoría farmacéutica personalizada.
       💉Toma de presión y control básico.
      </section>
      <section id="productos" className="section"> <h2>🛒 Productos Destacados</h2>
      <p> 🧴 Contamos con una amplia variedad de medicamentos, productos de cuidado personal y suplementos alimenticios. </p> 
      </section>
       <div className="home-images">
        <img src={farmaciaImg} alt="Farmacia" className="home-img" />
        <img src={medicamentosImg} alt="Medicamentos" className="home-img" />
       <br></br>
      </div>
    </div>
  );
}

export default Home;

