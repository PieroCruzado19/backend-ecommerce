const pool = require("../db");

exports.obtenerProductos = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM productos ORDER BY id DESC");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener productos" });
  }
};

exports.crearProducto = async (req, res) => {
  try {
    const { nombre, descripcion, precio, stock } = req.body;

    let imagen = null;
    if (req.file) {
      imagen = "/uploads/" + req.file.filename;
    }

    const [result] = await pool.query(
      "INSERT INTO productos (nombre, descripcion, precio, stock, imagen) VALUES (?, ?, ?, ?, ?)",
      [nombre, descripcion, precio, stock, imagen]
    );

    const [nuevo] = await pool.query(
      "SELECT * FROM productos WHERE id = ?",
      [result.insertId]
    );

    res.status(201).json(nuevo[0]);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al crear producto" });
  }
  
};

exports.eliminarProducto = async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query("DELETE FROM productos WHERE id = ?", [id]);

    res.json({ message: "Producto eliminado" });

  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Error al eliminar producto" });
  }
};

exports.obtenerProducto = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query("SELECT * FROM productos WHERE id = ?", [id]);
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener producto" });
  }
};

exports.actualizarProducto = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, descripcion, precio, stock } = req.body;

    let imagenQuery = "";
    let imagenValue = [];

    if (req.file) {
      imagenQuery = ", imagen = ?";
      imagenValue = ["/uploads/" + req.file.filename];
    }

    await pool.query(
      `UPDATE productos SET nombre=?, descripcion=?, precio=?, stock=? ${imagenQuery} WHERE id=?`,
      [nombre, descripcion, precio, stock, ...imagenValue, id]
    );

    res.json({ message: "Producto actualizado" });

  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Error al actualizar" });
  }
};
