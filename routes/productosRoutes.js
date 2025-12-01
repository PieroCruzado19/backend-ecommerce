const express = require("express");
const router = express.Router();

const controller = require("../controllers/productosController");
const upload = require("../middlewares/upload");

// Obtener todos los productos
router.get("/", controller.obtenerProductos);

// Obtener un solo producto por ID
router.get("/:id", controller.obtenerProducto);

// Crear producto (con imagen)
router.post("/", upload.single("imagen"), controller.crearProducto);

// Actualizar producto (con imagen opcional)
router.put("/:id", upload.single("imagen"), controller.actualizarProducto);

// Eliminar producto
router.delete("/:id", controller.eliminarProducto);

module.exports = router;
