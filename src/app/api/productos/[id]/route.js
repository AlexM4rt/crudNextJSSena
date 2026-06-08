import { NextResponse } from "next/server";
import { getProductoById, updateProducto, deleteProducto } from "@/lib/db";
// GET /api/productos/1 -> Retorna un producto por ID
export async function GET(request, { params }) {
  const producto = getProductoById(params.id);
  if (!producto) {
    return NextResponse.json({ error: "No encontrado" }, { status: 404 });
  }
  return NextResponse.json(producto);
}
// PUT /api/productos/1 -> Actualiza un producto
export async function PUT(request, { params }) {
  const { id } = await params;
  const body = await request.json();

  if (!body.nombre && !body.precio) {
    return NextResponse.json({ error: "No encontrado" }, { status: 404 });
  }

  const actualizado = updateProducto(Number(id), body);

  if (!actualizado) {
    return NextResponse.json({ error: "No encontrado" }, { status: 404 });
  }
  return NextResponse.json(actualizado, { status: 200 });
}
// DELETE /api/productos/1 -> Elimina un producto
export async function DELETE(request, { params }) {
  const { id } = await params;
  const result = deleteProducto(id);
  //const eliminado = await deleteProducto(params.id);
  if (!result) {
    return NextResponse.json({ error: "No encontrado" }, { status: 404 });
  }
  return NextResponse.json({ mensaje: "Producto eliminado correctamente" });
}
