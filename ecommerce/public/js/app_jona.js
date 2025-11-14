document.addEventListener("DOMContentLoaded", () => {
const app = document.getElementById("app");

function loadPage(page) {
fetch(page)
.then(res => res.text())
.then(html => {
app.innerHTML = html;
});
}

document.querySelectorAll("nav a").forEach(link => {
link.addEventListener("click", e => {
e.preventDefault();
const page = e.target.getAttribute("href");
loadPage(page);
});
});
});



// app.js - Versión completa y funcional - version jona original
/*class ProductManager {
    constructor() {
        this.productos = [];
        this.init();
    }

    async init() {
        await this.cargarProductos();
        this.actualizarEstadisticas();
        this.setupEventListeners();
    }

    async cargarProductos() {
        try {
            const response = await fetch('/api/productos');
            this.productos = await response.json();
            this.renderProductos();
        } catch (error) {
            console.error('Error cargando productos:', error);
            // Datos de ejemplo si falla la API
            this.productos = [
                { 
                    id: 1, 
                    nombre: "MacBook Pro 16\"", 
                    precio: 2499, 
                    categoria: "electronica", 
                    stock: 8, 
                    imagen: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300&h=200&fit=crop",
                    descripcion: "Laptop profesional con chip M2 Max",
                    vendidos: 45,
                    rating: 4.8
                },
                { 
                    id: 2, 
                    nombre: "iPhone 15 Pro", 
                    precio: 999, 
                    categoria: "electronica", 
                    stock: 15, 
                    imagen: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=300&h=200&fit=crop",
                    descripcion: "El smartphone más avanzado",
                    vendidos: 120,
                    rating: 4.9
                },
                { 
                    id: 3, 
                    nombre: "Nike Air Max", 
                    precio: 180, 
                    categoria: "deportes", 
                    stock: 25, 
                    imagen: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=200&fit=crop",
                    descripcion: "Zapatillas deportivas premium",
                    vendidos: 89,
                    rating: 4.7
                }
            ];
            this.renderProductos();
        }
    }

    renderProductos() {
        const grid = document.getElementById('productos-grid');
        
        if (!grid) {
            console.error('No se encontró el elemento productos-grid');
            return;
        }
        
        if (this.productos.length === 0) {
            grid.innerHTML = `
                <div class="col-12">
                    <div class="empty-state">
                        <i class="fas fa-box-open"></i>
                        <h3>No hay productos</h3>
                        <p>Comienza agregando tu primer producto</p>
                        <button class="btn btn-primary" onclick="mostrarFormulario()">
                            <i class="fas fa-plus me-2"></i>Agregar Producto
                        </button>
                    </div>
                </div>
            `;
            return;
        }

        grid.innerHTML = this.productos.map(producto => this.crearProductoCard(producto)).join('');
    }

    crearProductoCard(producto) {
    const imagenUrl = producto.imagen || 'https://via.placeholder.com/400x300/667eea/ffffff?text=Producto';
    
    return `
        <div class="product-card">
            <div class="product-image-container">
                <img src="${imagenUrl}" 
                     class="product-image" 
                     alt="${producto.nombre}"
                     onclick="productManager.ampliarImagen('${imagenUrl}', '${producto.nombre}')"
                     style="cursor: pointer">
            </div>
            <div class="product-content">
                <div class="product-header">
                    <h5 class="product-name">${producto.nombre}</h5>
                    <div class="product-price">$${parseFloat(producto.precio).toFixed(2)}</div>
                </div>
                <div class="product-meta">
                    <span class="product-category">${this.getCategoriaIcon(producto.categoria)} ${this.formatCategoria(producto.categoria)}</span>
                    <span class="product-stock">${producto.stock} en stock</span>
                </div>
                <p class="product-description">${producto.descripcion || 'Sin descripción disponible'}</p>
                <div class="product-actions">
                    <button class="btn-action btn-edit" onclick="productManager.editarProducto(${producto.id})">
                        <i class="fas fa-edit"></i> Editar
                    </button>
                    <button class="btn-action btn-delete" onclick="productManager.eliminarProducto(${producto.id})">
                        <i class="fas fa-trash"></i> Eliminar
                    </button>
                </div>
            </div>
        </div>
    `;
}

    getCategoriaIcon(categoria) {
        const icons = {
            'electronica': '📱',
            'ropa': '👕',
            'hogar': '🏠',
            'deportes': '⚽',
            'otros': '📦'
        };
        return icons[categoria] || '📦';
    }

    formatCategoria(categoria) {
        const categorias = {
            'electronica': 'Electrónica',
            'ropa': 'Ropa',
            'hogar': 'Hogar',
            'deportes': 'Deportes',
            'otros': 'Otros'
        };
        return categorias[categoria] || categoria;
    }

    async guardarProducto() {
        const producto = {
            nombre: document.getElementById('nombre').value,
            precio: parseFloat(document.getElementById('precio').value),
            categoria: document.getElementById('categoria').value,
            descripcion: document.getElementById('descripcion').value,
            stock: parseInt(document.getElementById('stock').value),
            imagen: document.getElementById('imagen').value || 'https://via.placeholder.com/300x200/007bff/ffffff?text=Producto'
        };

        // Validación básica
        if (!producto.nombre || !producto.precio) {
            this.mostrarNotificacion('Por favor completa los campos obligatorios', 'error');
            return;
        }

        try {
            const id = document.getElementById('producto-id').value;
            let response;

            if (id) {
                // Editar producto existente
                response = await fetch(`/api/productos/${id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(producto)
                });
            } else {
                // Nuevo producto
                response = await fetch('/api/productos', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(producto)
                });
            }

            if (response.ok) {
                await this.cargarProductos();
                this.actualizarEstadisticas();
                this.cerrarModal();
                this.mostrarNotificacion('✅ Producto guardado correctamente', 'success');
            } else {
                throw new Error('Error en la respuesta del servidor');
            }
        } catch (error) {
            console.error('Error:', error);
            this.mostrarNotificacion('❌ Error al guardar el producto', 'error');
        }
    }

    async eliminarProducto(id) {
        if (confirm('¿Estás seguro de que quieres eliminar este producto?')) {
            try {
                const response = await fetch(`/api/productos/${id}`, { 
                    method: 'DELETE' 
                });

                if (response.ok) {
                    await this.cargarProductos();
                    this.actualizarEstadisticas();
                    this.mostrarNotificacion('🗑️ Producto eliminado correctamente', 'success');
                } else {
                    throw new Error('Error al eliminar');
                }
            } catch (error) {
                console.error('Error:', error);
                this.mostrarNotificacion('❌ Error al eliminar el producto', 'error');
            }
        }
    }

    editarProducto(id) {
        const producto = this.productos.find(p => p.id === id);
        if (producto) {
            document.getElementById('producto-id').value = producto.id;
            document.getElementById('nombre').value = producto.nombre;
            document.getElementById('precio').value = producto.precio;
            document.getElementById('categoria').value = producto.categoria;
            document.getElementById('descripcion').value = producto.descripcion || '';
            document.getElementById('stock').value = producto.stock;
            document.getElementById('imagen').value = producto.imagen;
            
            this.actualizarVistaPrevia();
            this.mostrarFormulario('Editar Producto');
        }
    }

    mostrarFormulario(titulo = 'Nuevo Producto') {
        document.getElementById('modalFormularioTitulo').textContent = titulo;
        const modal = new bootstrap.Modal(document.getElementById('modalFormulario'));
        modal.show();
    }

    cerrarModal() {
        const modalElement = document.getElementById('modalFormulario');
        const modal = bootstrap.Modal.getInstance(modalElement);
        if (modal) {
            modal.hide();
        }
        this.limpiarFormulario();
    }

    limpiarFormulario() {
        document.getElementById('producto-form').reset();
        document.getElementById('producto-id').value = '';
        document.getElementById('preview-img').src = 'https://via.placeholder.com/200x150/007bff/ffffff?text=Vista+Previa';
    }

    actualizarVistaPrevia() {
        const url = document.getElementById('imagen').value;
        const previewImg = document.getElementById('preview-img');
        if (previewImg) {
            previewImg.src = url || 'https://via.placeholder.com/200x150/007bff/ffffff?text=Vista+Previa';
        }
    }

    ampliarImagen(url, nombre) {
        const imagenAmpliada = document.getElementById('imagenAmpliada');
        const modalTitulo = document.getElementById('modalImagenTitulo');
        
        if (imagenAmpliada && modalTitulo) {
            imagenAmpliada.src = url || 'https://via.placeholder.com/600x400/007bff/ffffff?text=Imagen+No+Disponible';
            modalTitulo.textContent = nombre;
            const modal = new bootstrap.Modal(document.getElementById('modalImagen'));
            modal.show();
        }
    }

    filtrarProductos() {
        const busqueda = document.getElementById('buscador').value.toLowerCase();
        const productosFiltrados = this.productos.filter(producto => 
            producto.nombre.toLowerCase().includes(busqueda) ||
            producto.categoria.toLowerCase().includes(busqueda) ||
            (producto.descripcion && producto.descripcion.toLowerCase().includes(busqueda))
        );
        
        const grid = document.getElementById('productos-grid');
        if (grid) {
            if (productosFiltrados.length === 0) {
                grid.innerHTML = `
                    <div class="col-12">
                        <div class="empty-state">
                            <i class="fas fa-search"></i>
                            <h3>No se encontraron productos</h3>
                            <p>Intenta con otros términos de búsqueda</p>
                        </div>
                    </div>
                `;
            } else {
                grid.innerHTML = productosFiltrados.map(producto => this.crearProductoCard(producto)).join('');
            }
        }
    }

    actualizarEstadisticas() {
        const totalProductos = this.productos.length;
        const totalStock = this.productos.reduce((sum, p) => sum + p.stock, 0);
        const totalVendidos = this.productos.reduce((sum, p) => sum + (p.vendidos || 0), 0);
        const valorInventario = this.productos.reduce((sum, p) => sum + (p.precio * p.stock), 0);

        // Actualizar estadísticas solo si los elementos existen
        const totalProductosElem = document.getElementById('total-productos');
        const totalStockElem = document.getElementById('total-stock');
        const totalVendidosElem = document.getElementById('total-vendidos');
        const valorInventarioElem = document.getElementById('valor-inventario');

        if (totalProductosElem) totalProductosElem.textContent = totalProductos;
        if (totalStockElem) totalStockElem.textContent = totalStock;
        if (totalVendidosElem) totalVendidosElem.textContent = totalVendidos;
        if (valorInventarioElem) valorInventarioElem.textContent = `$${(valorInventario / 1000).toFixed(1)}K`;
    }

    mostrarNotificacion(mensaje, tipo) {
        // Crear notificación toast simple
        const toast = document.createElement('div');
        toast.className = `alert alert-${tipo === 'success' ? 'success' : 'danger'} alert-dismissible fade show position-fixed`;
        toast.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
        toast.innerHTML = `
            ${mensaje}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        document.body.appendChild(toast);
        
        // Auto-eliminar después de 4 segundos
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 4000);
    }

    setupEventListeners() {
        const imagenInput = document.getElementById('imagen');
        if (imagenInput) {
            imagenInput.addEventListener('input', () => {
                this.actualizarVistaPrevia();
            });
        }

        // Enter en el buscador
        const buscador = document.getElementById('buscador');
        if (buscador) {
            buscador.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.filtrarProductos();
                }
            });
        }
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    window.productManager = new ProductManager();
    console.log('ProductManager inicializado correctamente');
});

// Funciones globales para los onclick del HTML
function mostrarFormulario() {
    if (window.productManager) {
        window.productManager.mostrarFormulario();
    } else {
        console.error('ProductManager no está inicializado');
    }
}

function guardarProducto() {
    if (window.productManager) {
        window.productManager.guardarProducto();
    } else {
        console.error('ProductManager no está inicializado');
    }
}

function filtrarProductos() {
    if (window.productManager) {
        window.productManager.filtrarProductos();
    } else {
        console.error('ProductManager no está inicializado');
    }
}*/