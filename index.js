const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 4000;

// Permite peticiones desde React en desarrollo (Vite y CRA)
app.use(
  cors({
    origin: [
      'http://localhost:5173',
      'http://127.0.0.1:5173',
      'http://localhost:3000',
      'http://127.0.0.1:3000',
    ],
  })
);

// Permite leer JSON en el body de las peticiones POST/PUT/PATCH
app.use(express.json());

// "Base de datos" en memoria: se reinicia al apagar el servidor
let productos = [
  { id: 1, nombre: 'Mouse Gamer', precio: 25.99, categoria: 'Perifericos' },
  { id: 2, nombre: 'Teclado Mecanico', precio: 59.99, categoria: 'Perifericos' },
  { id: 3, nombre: 'Monitor 24"', precio: 149.99, categoria: 'Monitores' },
];

// GET /api/productos -> devuelve todos los productos en JSON
app.get('/api/productos', (req, res) => {
  res.json(productos);
});

// POST /api/productos -> agrega un nuevo producto al arreglo en memoria
app.post('/api/productos', (req, res) => {
  const { nombre, precio, categoria } = req.body;

  if (!nombre || precio === undefined || !categoria) {
    return res.status(400).json({
      error: 'Debes enviar nombre, precio y categoria.',
    });
  }

  const nuevoProducto = {
    id: productos.length ? productos[productos.length - 1].id + 1 : 1,
    nombre,
    precio,
    categoria,
  };

  productos.push(nuevoProducto);

  res.status(201).json({
    mensaje: 'Producto agregado correctamente.',
    producto: nuevoProducto,
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
