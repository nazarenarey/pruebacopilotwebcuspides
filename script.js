// Parallax efecto con requestAnimationFrame
const fondo = document.querySelector('.fondo');
const frente = document.querySelector('.frente');

function parallax() {
  let scrollY = window.scrollY;
  fondo.style.transform = `translateY(${scrollY * 0.2}px)`;
  frente.style.transform = `translateY(${scrollY * 0.5}px)`;
  requestAnimationFrame(parallax);
}
parallax();

// NOSOTROS: cambio de color palabra por palabra
const nosotrosSpans = document.querySelectorAll('.nosotros span');
let index = 0;
function animateNosotros() {
  if (index < nosotrosSpans.length) {
    nosotrosSpans[index].style.color = '#27221C';
    index++;
  }
  requestAnimationFrame(animateNosotros);
}
animateNosotros();

// PREPARACIÓN scroll-jacking horizontal
const cards = document.querySelector('.cards');
const wrapper = document.querySelector('.cards-wrapper');
let lastScroll = 0;

function