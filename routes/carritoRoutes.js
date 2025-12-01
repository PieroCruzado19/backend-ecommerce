const express = require("express");
const router = express.Router();
const controller = require("../controllers/carritoController");

router.get("/", controller.obtenerCarrito);
router.post("/", controller.agregarAlCarrito);
router.delete("/:id", controller.eliminarDelCarrito);

module.exports = router;
