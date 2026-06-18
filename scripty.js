const themeCheckbox = document.querySelector('.theme-switch__checkbox');
const body = document.body;

themeCheckbox.addEventListener('change', () => {
    // Se estiver marcado (estado padrão inicial), o site remove o modo claro e fica escuro
    if (themeCheckbox.checked) {
        body.classList.remove('light-mode');
    } else {
        // Se desmarcar (mudar para o lado do dia), adiciona o modo claro
        body.classList.add('light-mode');
    }
});