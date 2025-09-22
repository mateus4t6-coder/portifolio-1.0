    // Criar estrelas fixas coloridas
    const starsContainer = document.getElementById("stars");
    const totalStars = 900;
    const colors = ["#fff", "#ffd27f", "#ff7f7f", "#7fcfff"]; // branco, amarelo, vermelho, azul

    for (let i = 0; i < totalStars; i++) {
      const star = document.createElement("div");
      star.classList.add("star");

      const size = Math.random() * 2 + 0.5;
      const color = colors[Math.floor(Math.random() * colors.length)];

      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      star.style.background = color;
      star.style.top = `${Math.random() * window.innerHeight}px`;
      star.style.left = `${Math.random() * window.innerWidth}px`;

      starsContainer.appendChild(star);
    }
function createShootingStar() {
  const shootingStar = document.createElement("div");
  shootingStar.classList.add("shooting-star");

  // posição inicial aleatória
  shootingStar.style.top = `${Math.random() * window.innerHeight / 2}px`;
  shootingStar.style.left = `${Math.random() * window.innerWidth}px`;

  document.getElementById("stars").appendChild(shootingStar);

  // remover depois da animação
  setTimeout(() => {
    shootingStar.remove();
  }, 2000);
}
setInterval(() => {
  createShootingStar();
}, 1000);

function revealOnScroll() {
  const reveals = document.querySelectorAll(".reveal-bottom, .reveal-left, .reveal-right");

  reveals.forEach((el) => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;
    const elementVisible = 100;

    if (elementTop < windowHeight - elementVisible) {
      el.classList.add("active");
    } else {
      el.classList.remove("active"); // some se subir
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();
