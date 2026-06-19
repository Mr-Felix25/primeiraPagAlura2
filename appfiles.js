const botoes = document.querySelectorAll("button");

botoes.forEach(function (botao) {
    let curtiu = false;
    
    botao.addEventListener("click", botaoClicado);
    
    function botaoClicado() {
        console.log("fui clicado");
        let texto = botao.querySelector("span");
        
        // Garante que o span existe antes de mexer nele
        if (texto) {
            // Converte o texto atual para um número inteiro
            let contador = parseInt(texto.textContent) || 0; 
            
            if (!curtiu) {
                texto.textContent = contador + 1;
                curtiu = true;
            } else {
                texto.textContent = contador - 1;
                curtiu = false;
            }
        }
    }
});