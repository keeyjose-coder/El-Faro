function actualizarFechaHora() {
    const ahora = new Date();

    const opciones = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };

    const fecha = ahora.toLocaleDateString('es-ES', opciones);
    const hora = ahora.toLocaleTimeString('es-ES');

    const elemento = document.getElementById('fecha-hora');
    elemento.textContent = `${fecha} - ${hora}`;
}
function agregarArticulo() {
    const titulo = document.getElementById('titulo').value.trim();
    const descripcion = document.getElementById('descripcion').value.trim();

    if (titulo === "" || descripcion === "") {
        alert("Por favor completa todos los campos");
        return;
    }

    const contenedor = document.getElementById('lista-articulos');

    // Crear columna Bootstrap
    const columna = document.createElement('div');
    columna.className = 'col-md-4';

    columna.innerHTML = `
        <article class="noticia card h-100 shadow-sm">
            <div class="card-body">
                <h3 class="card-title h5">${titulo}</h3>
                <p><strong>Categoría:</strong> Negocios</p>
                <p class="card-text">${descripcion}</p>
            </div>
        </article>
    `;

    contenedor.appendChild(columna);

    // Actualizar contador
    const total = contenedor.children.length;
    document.getElementById('contador').textContent = "Total de artículos: " + total;

    // Limpiar inputs
    document.getElementById('titulo').value = "";
    document.getElementById('descripcion').value = "";
}
setInterval(actualizarFechaHora, 1000);
actualizarFechaHora();