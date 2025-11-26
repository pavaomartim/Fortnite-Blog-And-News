// Carrossel
const track = document.querySelector('.carousel-track');
const items = document.querySelectorAll('.carousel-item');
let currentIndex = 0;

// Função que move o carrossel
function updateCarousel() {
  const offset = currentIndex * -100;
  track.style.transform = `translateX(${offset}%)`;
}

// Automático (a cada 4s)
setInterval(() => {
  currentIndex++;
  if (currentIndex >= items.length) currentIndex = 0;
  updateCarousel();
}, 4000);

// Botões
const btnPrev = document.querySelector('.carousel-btn.prev');
const btnNext = document.querySelector('.carousel-btn.next');

btnPrev.addEventListener('click', () => {
  currentIndex--;
  if (currentIndex < 0) currentIndex = items.length - 1;
  updateCarousel();
});

btnNext.addEventListener('click', () => {
  currentIndex++;
  if (currentIndex >= items.length) currentIndex = 0;
  updateCarousel();
});

// Botões "Leia mais"
document.querySelectorAll('.btn').forEach(button => {
  button.addEventListener('click', () => {
    alert('Em breve você poderá ler o artigo completo!');
  });
});

// Botões "Leia mais"
document.querySelectorAll('li').forEach(button => {
  button.addEventListener('click', () => {
    alert('Em breve você poderá acessar esta aba!');
  });
});


// Selecionando os elementos
const menuToggle = document.getElementById('menuToggle');  // Botão ☰
const sideMenu = document.getElementById('sideMenu');  // Menu lateral

// Garantir que o menu seja controlado apenas pelo botão no celular
menuToggle.addEventListener('click', () => {
  // Alterna a visibilidade do menu lateral
  sideMenu.classList.toggle('active');
});

// Se o tamanho da tela for menor ou igual a 768px (celulares)
if (window.innerWidth <= 768) {
  // Desabilita o comportamento de hover em telas pequenas
  const logo = document.querySelector('.logo');
  logo.removeEventListener('mouseenter', () => {});  // Remove o hover da logo
  logo.removeEventListener('mouseleave', () => {});  // Remove o hover da logo
  
  sideMenu.removeEventListener('mouseenter', () => {});  // Remove o hover do menu
  sideMenu.removeEventListener('mouseleave', () => {});  // Remove o hover do menu
} else {
  // Para desktops (telas grandes), mantemos o comportamento de hover

  // Abre o menu ao passar o mouse sobre a logo
  const logo = document.querySelector('.logo');
  logo.addEventListener('mouseenter', () => {
    sideMenu.classList.add('active');  // Abre o menu ao passar o mouse sobre a logo
  });

  // fecha quando o mouse sai do menu por 400ms
  sideMenu.addEventListener("mouseleave", () => {
    menuTimeout = setTimeout(() => {
      sideMenu.classList.remove("active");
    }, 400);
  });


  // Impede que o menu feche quando o mouse estiver dentro do menu lateral
  sideMenu.addEventListener('mouseenter', () => {
    clearTimeout(menuTimeout);  // Cancela qualquer fechamento automático
  });

  // Fecha o menu ao sair do menu lateral
  sideMenu.addEventListener('mouseleave', () => {
    menuTimeout = setTimeout(() => {
      sideMenu.classList.remove('active');
    }, 400);
  });
}