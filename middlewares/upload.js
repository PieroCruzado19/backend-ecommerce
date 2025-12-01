const multer = require("multer");
const path = require("path");

// Configurar almacenamiento
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

// Validar imágenes
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const tipos = /jpeg|jpg|png|gif/;
    const ext = tipos.test(path.extname(file.originalname).toLowerCase());
    const mime = tipos.test(file.mimetype);
    if (ext && mime) cb(null, true);
    else cb("Error: Solo se permiten imágenes");
  }
});

module.exports = upload;
