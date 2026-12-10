const lista = document.getElementById('lista');
const formulario = document.getElementById('formulario');

// GET: obtiene y muestra los productos
async function cargarProductos(url = '/productos') {
    const respuesta = await fetch(url);
    const productos = await respuesta.json();

    lista.innerHTML = '';

    productos.forEach(p => {
        const li = document.createElement('li');
        li.textContent = `${p.id} - ${p.nombre}: $${p.precio} - Categoría: ${p.categoria} `;

        // Botón para eliminar el producto
        const botonEliminar = document.createElement('button');
        botonEliminar.textContent = 'Eliminar';
        botonEliminar.addEventListener('click', () => eliminarProducto(p.id));

        li.appendChild(botonEliminar);
        lista.appendChild(li);
    });
}

// POST: envía el formulario a la API
formulario.addEventListener('submit', async (e) => {
    e.preventDefault();

    const respuesta = await fetch('/productos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            nombre: document.getElementById('nombre').value,
            precio: document.getElementById('precio').value,
            categoria: document.getElementById('categoria').value
        })
    });

    const resultado = await respuesta.json();

    if (!respuesta.ok) {
        alert(resultado.error);
        return;
    }

    formulario.reset();
    cargarProductos();
});

// DELETE: elimina un producto desde la página web
async function eliminarProducto(id) {
    const respuesta = await fetch(`/productos/${id}`, {
        method: 'DELETE'
    });

    const resultado = await respuesta.json();

    if (!respuesta.ok) {
        alert(resultado.error);
        return;
    }

    cargarProductos();
}

// Búsqueda por nombre usando GET /buscar?nombre=
document.getElementById('btnBuscar').addEventListener('click', () => {
    const nombre = document.getElementById('busqueda').value.trim();

    if (!nombre) {
        alert('Escriba un nombre para buscar');
        return;
    }

    cargarProductos(`/buscar?nombre=${encodeURIComponent(nombre)}`);
});

// Volver a mostrar todos los productos
document.getElementById('btnMostrarTodos').addEventListener('click', () => {
    document.getElementById('busqueda').value = '';
    cargarProductos();
});

// Muestra los productos al abrir la página
cargarProductos();
