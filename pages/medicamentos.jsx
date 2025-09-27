import { useState } from "react";
import CardMedicamento from "../components/cardmedicamento";

const data = [
  { id: 1, nombre: "Paracetamol", precio: 5000, descripcion: "Analgésico y antipirético." },
  { id: 2, nombre: "Ibuprofeno", precio: 7000, descripcion: "Antiinflamatorio y analgésico." },
  { id: 3, nombre: "Amoxicilina", precio: 12000, descripcion: "Antibiótico de amplio espectro." },
  { id: 4, nombre: "Loratadina", precio: 9000, descripcion: "Antihistamínico para alergias." },
  { id: 5, nombre: "Omeprazol", precio: 11000, descripcion: "Protector gástrico contra la acidez." },
  { id: 6, nombre: "Aspirina", precio: 6000, descripcion: "Analgésico, antipirético y antiagregante plaquetario." },
  { id: 7, nombre: "Diclofenaco", precio: 8500, descripcion: "Antiinflamatorio para dolores musculares y articulares." },
  { id: 8, nombre: "Salbutamol", precio: 15000, descripcion: "Broncodilatador para el tratamiento del asma." },
  { id: 9, nombre: "Metformina", precio: 13000, descripcion: "Medicamento para el control de la diabetes tipo 2." },
  { id: 10, nombre: "Losartán", precio: 14000, descripcion: "Antihipertensivo para el control de la presión arterial." },
  { id: 11, nombre: "Clorfenamina", precio: 8000, descripcion: "Antihistamínico para aliviar síntomas de alergia." },
  { id: 12, nombre: "Prednisona", precio: 12500, descripcion: "Corticoide para tratar inflamaciones." },
  { id: 13, nombre: "Azitromicina", precio: 17000, descripcion: "Antibiótico para infecciones bacterianas." },
  { id: 14, nombre: "Tramadol", precio: 20000, descripcion: "Analgésico opioide para dolores intensos." },
  { id: 15, nombre: "Enalapril", precio: 14500, descripcion: "Medicamento para la hipertensión." },
];

export default function Medicamentos() {
  const [search, setSearch] = useState("");

  const filtrados = data.filter((med) =>
    med.nombre.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="medicamentos">
      <h2>Catálogo de Medicamentos</h2>
      <input
        className="search"
        type="text"
        placeholder="Buscar medicamento..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="grid">
        {filtrados.map((med) => (
          <CardMedicamento key={med.id} medicamento={med} />
        ))}
      </div>
    </div>
  );
}


