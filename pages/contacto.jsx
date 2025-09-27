import { useState } from "react";
import "./contacto.css"; // ✅ Importa los estilos de este componente

export default function Contacto() {
  const [form, setForm] = useState({ nombre: "", correo: "", mensaje: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Mensaje enviado ✅");
    setForm({ nombre: "", correo: "", mensaje: "" });
  };

  return (
    <div className="contacto">
      <h2>Contacto</h2>
      <form onSubmit={handleSubmit}>
        <label>Nombre:</label>
        <input
          type="text"
          name="nombre"
          placeholder="Escribe tu nombre"
          value={form.nombre}
          onChange={handleChange}
          required
        />
        <label>Correo electrónico:</label>
        <input
          type="email"
          name="correo"
          placeholder="ejemplo@correo.com"
          value={form.correo}
          onChange={handleChange}
          required
        />
        <label>Mensaje:</label>
        <textarea
          name="mensaje"
          placeholder="Escribe tu mensaje aquí..."
          value={form.mensaje}
          onChange={handleChange}
          required
        ></textarea>
        <button type="submit">Enviar</button>
      </form>
    </div>
  );
}
