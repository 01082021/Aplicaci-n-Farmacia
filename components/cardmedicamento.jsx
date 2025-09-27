export default function CardMedicamento({ medicamento }) {
  return (
    <div className="card">
      <h3>{medicamento.nombre}</h3>
      <p>{medicamento.descripcion}</p>
      <p><strong>Precio:</strong> ${medicamento.precio}</p>
    </div>
  );
}
