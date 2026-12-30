
// Tus 5 fotos iniciales (asegurate de que los nombres coincidan con tu carpeta fotos/)
const fotosBase = [
    { id: 1, src: "fotos/foto1.jpg.jpeg", titulo: "Nuestro primer recuerdo 💚" },
    { id: 2, src: "fotos/foto2.jpg.jpeg", titulo: "Un día inolvidable ✨" },
    { id: 3, src: "fotos/foto3.jpg.jpeg", titulo: "Con vos todo es mejor 🌿" },
    { id: 4, src: "fotos/foto4.jpg.jpeg", titulo: "Mi lugar favorito 😊" },
    { id: 5, src: "fotos/foto5.jpg.jpeg", titulo: "Por mil aventuras más 📸" }
];

const CLAVE_STORAGE = "album_polaroid_recuerdos";

// Cargar fotos guardadas en el navegador o arrancar con las 5 base
let recuerdos = JSON.parse(localStorage.getItem(CLAVE_STORAGE)) || fotosBase;

const galeria = document.getElementById("galeria");
const btnAbrirForm = document.getElementById("btn-abrir-form");
const panelAgregar = document.getElementById("panel-agregar");
const btnCancelarForm = document.getElementById("btn-cancelar-form");
const btnGuardarFoto = document.getElementById("btn-guardar-foto");
const inputTitulo = document.getElementById("input-titulo");
const inputFoto = document.getElementById("input-foto");

const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const modalTituloInput = document.getElementById("modal-titulo-input");
const cerrarModal = document.getElementById("cerrar-modal");

let recuerdoActualId = null;

function guardarEnNavegador() {
    localStorage.setItem(CLAVE_STORAGE, JSON.stringify(recuerdos));
}

function renderizarGaleria() {
    galeria.innerHTML = "";

    recuerdos.forEach((foto, index) => {
        const tarjeta = document.createElement("div");
        tarjeta.className = "polaroid";

        // Pequeña inclinación alternada tipo mesa de fotos
        const angulo = (index % 2 === 0 ? -1 : 1) * ((index % 3) + 1.5);
        tarjeta.style.transform = `rotate(${angulo}deg)`;

        tarjeta.innerHTML = `
            <img src="${foto.src}" alt="${foto.titulo}">
            <div class="polaroid-titulo">${foto.titulo}</div>
        `;

        tarjeta.addEventListener("click", () => abrirModal(foto));
        galeria.appendChild(tarjeta);
    });
}

function abrirModal(foto) {
    recuerdoActualId = foto.id;
    modalImg.src = foto.src;
    modalTituloInput.value = foto.titulo;
    modal.classList.remove("oculto");
}

// Editar el título en vivo desde la misma ventana
modalTituloInput.addEventListener("input", () => {
    const item = recuerdos.find(r => r.id === recuerdoActualId);
    if (item) {
        item.titulo = modalTituloInput.value;
        guardarEnNavegador();
        renderizarGaleria();
    }
});

cerrarModal.addEventListener("click", () => modal.classList.add("oculto"));
modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("oculto");
});

// Mostrar / ocultar formulario de nueva foto
btnAbrirForm.addEventListener("click", () => {
    panelAgregar.classList.remove("oculto");
});

btnCancelarForm.addEventListener("click", () => {
    panelAgregar.classList.add("oculto");
    inputTitulo.value = "";
    inputFoto.value = "";
});

// Agregar nueva foto desde la página
btnGuardarFoto.addEventListener("click", () => {
    const archivo = inputFoto.files[0];
    const titulo = inputTitulo.value.trim() || "Nuevo recuerdo 💚";

    if (!archivo) {
        alert("Elegí una foto primero 😊");
        return;
    }

    const lector = new FileReader();
    lector.onload = (e) => {
        const nueva = {
            id: Date.now(),
            src: e.target.result,
            titulo: titulo
        };
        recuerdos.push(nueva);
        guardarEnNavegador();
        renderizarGaleria();

        // Limpiar y cerrar panel
        inputTitulo.value = "";
        inputFoto.value = "";
        panelAgregar.classList.add("oculto");
    };
    lector.readAsDataURL(archivo);
});

renderizarGaleria();
