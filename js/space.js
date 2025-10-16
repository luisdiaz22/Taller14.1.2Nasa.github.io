const btnBuscar = document.getElementById('btnBuscar');
const inputBuscar = document.getElementById('inputBuscar');
const contenedor = document.getElementById('contenedor');

async function buscarImagenes() {
    const query = inputBuscar.value.trim();
    if (!query) return;

    contenedor.innerHTML = "<p class='text-center'>Cargando...</p>";

    try {
        const response = await fetch(`https://images-api.nasa.gov/search?q=${encodeURIComponent(query)}&media_type=image`);
        const data = await response.json();

        contenedor.innerHTML = "";
        const items = data.collection?.items || [];

        if (items.length === 0) {
            contenedor.innerHTML = "<p class='text-center'>No se encontraron resultados.</p>";
            return;
        }

        let fila;
        items.forEach((item, index) => {
            if (index % 3 === 0) {
                fila = document.createElement('div');
                fila.className = 'row mb-4';
                contenedor.appendChild(fila);
            }

            const { title, description, date_created } = item.data[0];
            const imageUrl = item.links?.[0]?.href || "";

            const col = document.createElement('div');
            col.className = 'col-md-4 mb-3';

            col.innerHTML = `
                <div class="card h-100">
                    ${imageUrl 
                        ? `<img src="${imageUrl}" class="card-img-top" alt="${title}" style="height:200px; object-fit:cover;">` 
                        : `<div class="card-img-top bg-secondary text-white d-flex justify-content-center align-items-center" style="height:200px;">Imagen no disponible</div>`
                    }
                    <div class="card-body" style="overflow-y:auto; max-height:200px;">
                        <h5 class="card-title">${title}</h5>
                        <p class="card-text">${description || "Sin descripción disponible."}</p>
                        <p class="card-text"><small class="text-muted">Fecha: ${date_created ? new Date(date_created).toLocaleDateString() : "Fecha no disponible"}</small></p>
                    </div>
                </div>
            `;

            fila.appendChild(col);
        });

    } catch (error) {
        console.error(error);
        contenedor.innerHTML = "<p class='text-center text-danger'>Ocurrió un error al buscar las imágenes.</p>";
    }
}

btnBuscar.addEventListener('click', buscarImagenes);

inputBuscar.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') buscarImagenes();
});
