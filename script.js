const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const modalText = document.getElementById("modal-text");

const obras = {
  noche: {
    img: "WhatsApp Image 2025-12-14 at 14.09.14.jpeg",
    title: "La noche estrellada",
    text: "Pintada en 1889, esta obra refleja el estado emocional de Van Gogh durante su estancia en un hospital psiquiátrico. El cielo en movimiento representa su mente inquieta y su forma única de ver el mundo.",
  },
  girasoles: {
    img: "WhatsApp Image 2025-12-14 at 14.10.10.jpeg",
    title: "Los girasoles",
    text: "Esta serie simboliza gratitud y amistad. Van Gogh utilizó tonos amarillos intensos para expresar energía, vida y admiración hacia la luz del sur de Francia.",
  },
  dormitorio: {
    img: "WhatsApp Image 2025-12-14 at 14.15.53.jpeg",
    title: "El dormitorio en Arlés",
    text: "Van Gogh buscó transmitir calma y simplicidad. Los colores planos y la perspectiva intencionalmente incorrecta refuerzan la sensación de intimidad y refugio.",
  },
};

function openModal(key) {
  modalImg.src = obras[key].img;
  modalTitle.innerText = obras[key].title;
  modalText.innerText = obras[key].text;
  modal.style.display = "flex";
}

function closeModal() {
  modal.style.display = "none";
}

function like(event) {
  event.stopPropagation();
  const span = event.target.querySelector("span");
  span.innerText = parseInt(span.innerText) + 1;
}
