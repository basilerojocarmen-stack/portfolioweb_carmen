const track = document.querySelector('.carrusel-track');
let pos = 0;
let velocidad = 1;
let animando = true; 

function moverCarrusel() {
  if (animando) {
    track.style.transform = `translateX(${pos}px)`;
    pos -= velocidad;

    const primera = track.children[0];
    const gap = 35; 

    if (pos <= -primera.offsetWidth - gap) {
      track.appendChild(primera);
      pos += primera.offsetWidth + gap;
    }
  }
  requestAnimationFrame(moverCarrusel);
}

const carrusel = document.querySelector('.carrusel');
carrusel.addEventListener('mouseenter', () => animando = false);
carrusel.addEventListener('mouseleave', () => animando = true);
moverCarrusel();

