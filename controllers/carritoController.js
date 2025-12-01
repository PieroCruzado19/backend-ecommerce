const pool = require("../db");

exports.obtenerCarrito = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT c.id, c.cantidad, p.nombre, p.precio, p.imagen
      FROM carrito c
      JOIN productos p ON c.producto_id = p.id
      ORDER BY c.id DESC
    `);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener carrito" });
  }
};

exports.agregarAlCarrito = async (req, res) => {
  try {
    const { producto_id, cantidad } = req.body;

    await pool.query(
      "INSERT INTO carrito (producto_id, cantidad) VALUES (?, ?)",
      [producto_id, cantidad]
    );

    res.json({ mensaje: "Producto agregado al carrito" });
  } catch (error) {
    res.status(500).json({ error: "Error al agregar al carrito" });
  }
};

exports.eliminarDelCarrito = async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query("DELETE FROM carrito WHERE id = ?", [id]);

    res.json({ mensaje: "Producto eliminado del carrito" });
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar producto" });
  }
};
