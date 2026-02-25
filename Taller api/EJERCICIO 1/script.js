const galeria = document.getElementById('galeria');
const buscador = document.getElementById('buscador');
const boton = document.getElementById('cargarMas');

const modal = document.getElementById('modal');
const imagenGrande = document.getElementById('imagenGrande');
const tituloModal = document.getElementById('tituloModal');
const cerrar = document.getElementById('cerrar');

let limite = 10;
let fotosTotales = [];

async function cargarFotos() {
    try {
        const respuesta = await fetch(`https://jsonplaceholder.typicode.com/photos?_limit=${limite}`);
        fotosTotales = await respuesta.json();
        mostrarFotos(fotosTotales);
    } catch (error) {
        galeria.innerHTML = "<p>Error al cargar las fotos.</p>";
    }
}

function mostrarFotos(fotos) {
    galeria.innerHTML = "";

    fotos.forEach(foto => {
        const card = document.createElement('div');
        card.classList.add('card');

        card.innerHTML = `
            <img src="${foto.thumbnailUrl}" alt="${foto.title}">
            <p>${foto.title}</p>
        `;

        card.addEventListener('click', () => {
            imagenGrande.src = foto.url;
            tituloModal.textContent = foto.title;
            modal.style.display = "flex";
        });

        galeria.appendChild(card);
    });
}

// Buscador
buscador.addEventListener('input', () => {
    const texto = buscador.value.toLowerCase();
    const filtradas = fotosTotales.filter(foto =>
        foto.title.toLowerCase().includes(texto)
    );
    mostrarFotos(filtradas);
});

// Cargar más
boton.addEventListener('click', () => {
    limite += 10;
    cargarFotos();
});

// Cerrar modal
cerrar.addEventListener('click', () => {
    modal.style.display = "none";
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});

cargarFotos();