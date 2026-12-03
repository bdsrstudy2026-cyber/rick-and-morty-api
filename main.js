const apiRick = async (pagina) => {
    let url = "https://rickandmortyapi.com/api/character/?page=" + pagina;
    
    try {
        const res = await fetch(url);
        const data = await res.json();

        const divRes = document.querySelector("#resultado");
        divRes.innerHTML = ""; // Limpiamos resultados anteriores para que la paginación funcione correctamente

        data.results.forEach(item => {
            const divItem = document.createElement("div");
            divItem.innerHTML = `
                <div class="card h-100 pokemon-block">
                    <img src="${item.image}" class="card-img-top" alt="${item.name}">
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title fw-bold mb-3">${item.name}</h5>
                        <p class="card-text mb-1"><b>Estatus:</b> <span class="${item.status.toLowerCase()}">${item.status}</span></p>
                        <p class="card-text mb-1"><b>Especie:</b> ${item.species}</p> 
                        <p class="card-text mb-4"><b>Género:</b> ${item.gender}</p>
                        <a href="#" class="btn btn-success mt-auto">Ver detalles</a>
                    </div>
                </div>
            `;
            divRes.appendChild(divItem);
        });
    } catch (error) {
        console.error("Error al cargar los personajes:", error);
    }
}

// Carga inicial
apiRick(1);