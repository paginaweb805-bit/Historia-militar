document.addEventListener("DOMContentLoaded", () => {

const btnEntrar = document.getElementById("btnEntrar");
const pantallaInicio = document.getElementById("pantalla-inicio");
const paginaPrincipal = document.getElementById("pagina-principal");

const nombreInput = document.getElementById("nombre");
const apodoInput = document.getElementById("apodo");

const mostrarNombre = document.getElementById("mostrarNombre");
const previewFoto = document.getElementById("previewFoto");

const fotoInput = document.getElementById("fotoPerfil");
const dialogo = document.getElementById("dialogo");
const imagenMapa = document.getElementById("imagenMapa");

const musica = document.getElementById("musica");
const musicaBtn = document.getElementById("musicaBtn");

let avatarSeleccionado = "";

/* CANCIONES RUSAS */
const canciones = [
  "https://upload.wikimedia.org/wikipedia/commons/4/45/Katyusha_instrumental.ogg",
  "https://upload.wikimedia.org/wikipedia/commons/5/5f/Red_Army_March.ogg",
  "https://upload.wikimedia.org/wikipedia/commons/3/3e/Soviet_Anthem_Instrumental.ogg"
];

/* AVATAR */
document.querySelectorAll(".avatares img").forEach(img => {
  img.addEventListener("click", () => {
    document.querySelectorAll(".avatares img").forEach(i => i.classList.remove("seleccionado"));
    img.classList.add("seleccionado");
    avatarSeleccionado = img.src;
  });
});

/* FOTO PERSONAL */
fotoInput.addEventListener("change", function () {
  const file = this.files[0];
  if (file) avatarSeleccionado = URL.createObjectURL(file);
});

/* ENTRAR */
btnEntrar.addEventListener("click", () => {

  if (!nombreInput.value || !apodoInput.value) {
    alert("Completa todos los campos.");
    return;
  }

  pantallaInicio.classList.add("hidden");
  paginaPrincipal.classList.remove("hidden");

  mostrarNombre.textContent = `${nombreInput.value} (${apodoInput.value})`;

  previewFoto.src = avatarSeleccionado || "https://i.imgur.com/1X6qQ6K.png";

  musica.src = canciones[0];
  musica.volume = 0.4;

  musica.play().catch(() => {
    console.log("Autoplay bloqueado");
  });

  hablar("Bienvenido, comandante. La historia militar de Rusia te espera.");
});

/* NARRADOR */
function hablar(texto) {
  dialogo.textContent = "";
  let i = 0;
  const interval = setInterval(() => {
    dialogo.textContent += texto[i];
    i++;
    if (i >= texto.length) clearInterval(interval);
  }, 25);
}

/* HISTORIA */
window.eventoHistoria = function (id) {
  const mapas = [
    "https://upload.wikimedia.org/wikipedia/commons/6/6c/Napoleons_russian_campaign_map.png",
    "https://upload.wikimedia.org/wikipedia/commons/3/3b/Battle_of_Stalingrad_map.png",
    "https://upload.wikimedia.org/wikipedia/commons/f/f4/Suvorov_Alps_map.png"
  ];

  imagenMapa.src = mapas[id];

  const textos = [
    "1812: Invasión de Napoleón a Rusia.",
    "1942: Batalla de Stalingrado.",
    "1799: Campaña de Suvórov."
  ];

  hablar(textos[id]);
};

/* QUIZ */
window.quiz = function (tipo) {
  document.getElementById("resultado").textContent =
    tipo === "bien" ? "✔ Correcto" : "✖ Incorrecto";
};

/* MÚSICA */
window.cambiarCancion = function (i) {
  musica.src = canciones[i];
  musica.play();
};

/* BOTÓN MÚSICA */
musicaBtn.addEventListener("click", () => {
  musica.paused ? musica.play() : musica.pause();
});

});