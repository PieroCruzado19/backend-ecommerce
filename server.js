const express = require("express");
const cors = require("cors");
require("dotenv").config();

const productosRoutes = require("./routes/productosRoutes");
const carritoRoutes = require("./routes/carritoRoutes");

const app = express();

app.use(cors());

// 👉 Servir imágenes
app.use("/uploads", express.static("uploads"));

// 👉 Servir panel admin
app.use("/admin", express.static("admin"));

// 👉 Rutas API (IMPORTANTE: VAN ANTES de express.json)
app.use("/api/productos", productosRoutes);
app.use("/api/carrito", carritoRoutes);

// 👉 JSON debe ir al final para no romper multer
app.use(express.json());

// Endpoint test
app.get("/health", (req, res) => res.send("backend funcionando"));

// Puerto del servidor
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));
