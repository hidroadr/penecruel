const botao = document.getElementById('botao-tema');
const corpoDaPagina = document.body;
const headerPagina = document.querySelector('header');
const footerPagina = document.querySelector('footer');

botao.addEventListener('click', () => {
    // Alterna a classe 'modo-escuro' nos elementos
    corpoDaPagina.classList.toggle('modo-escuro');
    headerPagina.classList.toggle('modo-escuro');
    footerPagina.classList.toggle('modo-escuro');

    // Altera o texto do botão com base na classe ativa
    if (corpoDaPagina.classList.contains('modo-escuro')) {
        botao.textContent = 'Alternar Modo Claro';
    } else {
        botao.textContent = 'Alternar Modo Escuro';
    }
});
