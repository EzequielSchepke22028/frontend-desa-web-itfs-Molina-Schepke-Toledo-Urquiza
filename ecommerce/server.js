const express = require('express');
const path = require('path');
const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Datos de ejemplo con MEJORES IMÁGENES
let productos = [
    { 
        id: 1, 
        nombre: "MacBook Pro 16\" M2", 
        precio: 2499, 
        categoria: "electronica", 
        stock: 8, 
        imagen: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop",
        descripcion: "Laptop profesional con chip M2 Max, perfecta para diseño y desarrollo.",
        vendidos: 45,
        rating: 4.8
    },
    { 
        id: 2, 
        nombre: "iPhone 15 Pro", 
        precio: 999, 
        categoria: "electronica", 
        stock: 15, 
        imagen: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop",
        descripcion: "El smartphone más avanzado con cámara profesional.",
        vendidos: 120,
        rating: 4.9
    },
    { 
        id: 3, 
        nombre: "Nike Air Max 270", 
        precio: 150, 
        categoria: "deportes", 
        stock: 25, 
        imagen: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop",
        descripcion: "Zapatillas deportivas premium con tecnología Air Max.",
        vendidos: 89,
        rating: 4.7
    },
    { 
        id: 4, 
        nombre: "Samsung OLED TV", 
        precio: 1599, 
        categoria: "electronica", 
        stock: 5, 
        imagen: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=300&fit=crop",
        descripcion: "TV 4K OLED 65\" con colores vibrantes y sonido envolvente.",
        vendidos: 23,
        rating: 4.6
    },
    { 
        id: 5, 
        nombre: "Silla Gaming Pro", 
        precio: 299, 
        categoria: "hogar", 
        stock: 12, 
        imagen: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=300&fit=crop",
        descripcion: "Silla ergonómica para gaming con soporte lumbar ajustable.",
        vendidos: 67,
        rating: 4.5
    },
    { 
        id: 6, 
        nombre: "Cámara Sony A7III", 
        precio: 1999, 
        categoria: "electronica", 
        stock: 7, 
        imagen: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&h=300&fit=crop",
        descripcion: "Cámara mirrorless full-frame para fotografía profesional.",
        vendidos: 34,
        rating: 4.9
    }
];

// Rutas principales
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.get('/admin', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// API endpoints
app.get('/api/productos', (req, res) => {
    res.json(productos);
});

app.get('/api/estadisticas', (req, res) => {
    const totalProductos = productos.length;
    const totalStock = productos.reduce((sum, p) => sum + p.stock, 0);
    const totalVendidos = productos.reduce((sum, p) => sum + (p.vendidos || 0), 0);
    const valorInventario = productos.reduce((sum, p) => sum + (p.precio * p.stock), 0);
    
    res.json({
        totalProductos,
        totalStock,
        totalVendidos,
        valorInventario,
        productosPopulares: productos.sort((a, b) => (b.vendidos || 0) - (a.vendidos || 0)).slice(0, 3)
    });
});

app.post('/api/productos', (req, res) => {
    const nuevoProducto = {
        id: productos.length + 1,
        ...req.body,
        stock: parseInt(req.body.stock) || 0,
        vendidos: 0,
        rating: 4.0
    };
    productos.push(nuevoProducto);
    res.json(nuevoProducto);
});

app.put('/api/productos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = productos.findIndex(p => p.id === id);
    if (index !== -1) {
        productos[index] = { ...productos[index], ...req.body };
        res.json(productos[index]);
    } else {
        res.status(404).json({ error: 'Producto no encontrado' });
    }
});

app.delete('/api/productos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    productos = productos.filter(p => p.id !== id);
    res.json({ success: true });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`));