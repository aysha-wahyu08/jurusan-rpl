const menuToggle = document.getElementById("menuToggle");
const navMenu = document.querySelector(".nav-menu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});
const elements = document.querySelectorAll('.scroll-anim');

function scrollAnimation() {
  const windowHeight = window.innerHeight;

  elements.forEach((el, i) => {
    const elementTop = el.getBoundingClientRect().top;

    if (elementTop < windowHeight - 100) {
      el.style.transitionDelay = `${i * 0.15}s`;
      el.classList.add('show');
    }
  });
}

window.addEventListener('load', scrollAnimation);
window.addEventListener('scroll', scrollAnimation);

