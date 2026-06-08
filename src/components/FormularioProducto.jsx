"use client";
import { useState, useEffect } from "react";
import axios from "axios";
export default function FormularioProducto({
  productoEditar,
  onGuardar,
  onCancelar,
}) {
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [stock, setStock] = useState("");
  // Si viene un producto a editar, llenar el formulario
  useEffect(() => {
    if (productoEditar) {
      setNombre(productoEditar.nombre);
      setPrecio(productoEditar.precio);
      setStock(productoEditar.stock);
    } else {
      setNombre("");
      setPrecio("");
      setStock("");
    }
  }, [productoEditar]);
  async function manejarEnvio(e) {
    e.preventDefault();
    const datos = { nombre, precio: Number(precio), stock: Number(stock) };
    if (productoEditar) {
      // Actualizar producto existente
      await axios.put("/api/productos/" + productoEditar.id, datos);
    } else {
      // Crear producto nuevo
      await axios.post("/api/productos", datos);
    }
    onGuardar();
  }
  return (
    <form
      onSubmit={manejarEnvio}
      style={{
        border: "1px solid #ccc",
        padding: "1rem",
        marginBottom: "2rem",
      }}
    >
      <h2>{productoEditar ? "Editar Producto" : "Agregar Producto"}</h2>
      <div>
        <label>
          Nombre:{" "}
          <input
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />
        </label>
      </div>
      <div>
        <label>
          Precio:{" "}
          <input
            type="number"
            value={precio}
            onChange={(e) => setPrecio(e.target.value)}
            required
          />
        </label>
      </div>
      <div>
        <label>
          Stock:{" "}
          <input
            type="number"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
          />
        </label>
      </div>
      <button type="submit">
        {productoEditar ? "Guardar cambios" : "Agregar"}
      </button>
      {productoEditar && (
        <button type="button" onClick={onCancelar}>
          Cancelar
        </button>
      )}
    </form>
  );
}
