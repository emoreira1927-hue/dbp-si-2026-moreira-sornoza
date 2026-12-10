const express = require('express');
const app = express();
const PORT = 3000;

// Permite recibir datos en formato JSON
app.use(express.json());

// Publica los archivos de la carpeta public
app.use(express.static('public'));

// "Base de datos" temporal
let productos = [
    { id: 1, nombre: 'Laptop', precio: 850, categoria: 'Computadoras' },
    { id: 2, nombre: 'Mouse', precio: 15, categoria: 'Accesorios' },
    { id: 3, nombre: 'Teclado', precio: 25, categoria: 'Accesorios' }
];

let siguienteId = 4;

// Listar todos los productos
app.get('/productos', (req, res) => {
    res.json(productos);
});

// Buscar productos por nombre
app.get('/buscar', (req, res) => {
    const nombre = req.query.nombre;

    if (!nombre || !nombre.trim()) {
        return res.status(400).json({
            error: 'Debe proporcionar un nombre para buscar'
        });
    }

    const resultado = productos.filter(p =>
        p.nombre.toLowerCase().includes(nombre.trim().toLowerCase())
    );

    res.json(resultado);
});

// Obtener un producto por su id
app.get('/productos/:id', (req, res) => {
    const id = Number(req.params.id);
    const producto = productos.find(p => p.id === id);

    if (!producto) {
        return res.status(404)
            .json({ error: 'Producto no encontrado' });
    }

    res.json(producto);
});

// Crear un producto nuevo
app.post('/productos', (req, res) => {
    const { nombre, precio, categoria } = req.body;

    if (!nombre || precio === undefined || precio === '') {
        return res.status(400).json({
            error: 'Nombre y precio son obligatorios'
        });
    }

    const precioNumero = Number(precio);

    if (!Number.isFinite(precioNumero) || precioNumero < 0) {
        return res.status(400).json({
            error: 'El precio debe ser un número válido y no puede ser negativo'
        });
    }

    const nuevo = {
        id: siguienteId++,
        nombre: nombre.trim(),
        precio: precioNumero,
        categoria: categoria ? categoria.trim() : 'Sin categoría'
    };

    productos.push(nuevo);
    res.status(201).json(nuevo);
});

// Actualizar un producto
app.put('/productos/:id', (req, res) => {
    const id = Number(req.params.id);
    const producto = productos.find(p => p.id === id);

    if (!producto) {
        return res.status(404)
            .json({ error: 'Producto no encontrado' });
    }

    const { nombre, precio, categoria } = req.body;

    if (nombre !== undefined) {
        if (typeof nombre !== 'string' || !nombre.trim()) {
            return res.status(400).json({
                error: 'El nombre no puede estar vacío'
            });
        }
        producto.nombre = nombre.trim();
    }

    if (precio !== undefined) {
        if (precio === '') {
            return res.status(400).json({
                error: 'El precio debe ser un número válido y no puede ser negativo'
            });
        }

        const precioNumero = Number(precio);

        if (!Number.isFinite(precioNumero) || precioNumero < 0) {
            return res.status(400).json({
                error: 'El precio debe ser un número válido y no puede ser negativo'
            });
        }

        producto.precio = precioNumero;
    }

    if (categoria !== undefined) {
        producto.categoria = String(categoria).trim();
    }

    res.json(producto);
});

// Eliminar un producto
app.delete('/productos/:id', (req, res) => {
    const id = Number(req.params.id);
    const existe = productos.some(p => p.id === id);

    if (!existe) {
        return res.status(404)
            .json({ error: 'Producto no encontrado' });
    }

    productos = productos.filter(p => p.id !== id);
    res.json({ mensaje: 'Producto eliminado' });
});

// El servidor permanece al final del archivo
app.listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`);
});
