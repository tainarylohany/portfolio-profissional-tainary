function escrevendoLetra(elemento) {
  const arrTexto = elemento.innerHTML.split('');
  elemento.innerHTML = '';

  arrTexto.forEach((letra, i) => {
    setTimeout(() => {
      elemento.innerHTML += letra;
    }, 75 * i);
  });
}

const titulo = document.querySelector('.digitando');
if (titulo) {
  escrevendoLetra(titulo);
}

const ativaMenu = document.querySelector('.fa-bars');
const navMenu = document.querySelector('header .navegacao-primaria');

if (ativaMenu && navMenu) {
  ativaMenu.addEventListener('click', () => {
    navMenu.classList.toggle('ativo');

    if (ativaMenu.classList.contains('fa-bars')) {
      ativaMenu.classList.remove('fa-bars');
      ativaMenu.classList.add('fa-x');
    } else {
      ativaMenu.classList.remove('fa-x');
      ativaMenu.classList.add('fa-bars');
    }
  });
}

const btnTopo = document.getElementById("btnTopo");

btnTopo.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
