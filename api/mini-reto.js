export default function handler(req, res) {
  const nombre = req.query.nombre || "anónimo";

  // Simular error si el nombre es "error"
  if (nombre.toLowerCase() === "error") {
    return res.status(500).json({
      error: "Fallo en /api/mini-reto",
      detalle: "El nombre ingresado no puede ser procesado. Por favor, escriba uno nuevo."
    });
  }

  // Agregar timestamp
  const timestamp = new Date().toISOString();

  res.status(200).json({
    resultado: `Nombre procesado: ${nombre.toUpperCase()}`,
    timestamp: timestamp
  });
}