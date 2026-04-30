(function() {
    function criarFaixas() {
        const elementosComFaixas = document.querySelectorAll('[faixas');

        elementosComFaixas.forEach(el => {
            const qtdFaixas = +el.getAttribute('faixas');
            
            for(let i = 0 ; i < qtdFaixas; i++) {
                const faixa = document.createElement('div');
                faixa.classList.add('faixa');
                el.appendChild(faixa);
                };  
        });
    }

    criarFaixas();

}) () 
