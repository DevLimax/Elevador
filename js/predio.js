(function() {
    // -------------------------- Pavimentos
    function criarTerreo() {
        const janela = document.createElement('div');
        janela.classList.add('janela');

        const terreo = document.createElement('div');
        terreo.classList.add('terreo');

        terreo.appendChild(janela);
        terreo.setAttribute('andar', 't')

        return terreo;
    }

    function criarAndar(numero) {
        const porta = document.createElement('div');
        porta.classList.add('porta');

        const andar = document.createElement('div');
        andar.classList.add('andar');

        andar.appendChild(porta);
        andar.setAttribute('andar', numero)

        return andar;
    }

    function criarPavimentos() {
        const elementosComAndares = document.querySelectorAll('[andares');
        elementosComAndares.forEach(el => {
            const qtdAndares = +el.getAttribute('andares');
            for(let i = qtdAndares ; i > 0 ; i--) {
                el.appendChild(criarAndar(i));
            }
            el.appendChild(criarTerreo());
        })
    }

    criarPavimentos();

    // -------------------------- Elevador
    function iniciarOperacao() {
        const elevador = document.querySelector('.elevador');
        elevador.setAttribute('em-movimento', true);
    }

    function finalizarOperacao() {
        const elevador = document.querySelector('.elevador');
        elevador.removeAttribute('em-movimento');
    }

    function emMovimentacao() {
        const elevador = document.querySelector('.elevador');
        return elevador.hasAttribute('em-movimento');
    }

    function obterTamElevador() {
        const terreo = document.querySelector('[andar="t"]');
        return terreo.offsetHeight;
    };

    function criarElevador() {
        const fosso = document.querySelector('.fosso');

        const elevador = document.createElement('div');
        elevador.classList.add('elevador');
        elevador.style.height = obterTamElevador() + 'px';
        fosso.appendChild(elevador);
    };

    function obterPosicaoAtual () {
        const elevador = document.querySelector('.elevador');
        const estiloComputador = window.getComputedStyle(elevador);
        return +estiloComputador.bottom.replace(/\D/g, '');
    };

    function atualizarMostrador(texto) {
        const mostrador = document.querySelector('.mostrador');
        mostrador.innerHTML = texto;
    };

    function destacarControle(andar) {
        const botao = document.querySelector(`[destino="${andar}"]`)
        botao.classList.add('destaque');
    }

    function tirarDestaqueControle(andar) {
        const botao = document.querySelector(`[destino="${andar}"]`)
        botao.classList.remove('destaque');
    }

    function moverElevador(andar) {
        if (emMovimentacao()) return;

        iniciarOperacao();
        destacarControle(andar);

        const numero = andar === 't' ? 0 : +andar
        const elevador = document.querySelector('.elevador');
        
        const posicaoInicial = obterPosicaoAtual();
        const posicaoFinal = numero * obterTamElevador();
        const subindo = posicaoFinal > posicaoInicial;

         if (posicaoInicial === posicaoFinal) {
            finalizarOperacao();
            tirarDestaqueControle(andar);
            return
        }

        atualizarMostrador(subindo ? 'Subindo' : 'Descendo');

        let temporizador = setInterval(() => {
            const novaPosicao = obterPosicaoAtual() + (subindo ? 10 : -10);
            const terminou = subindo ? novaPosicao >= posicaoFinal : novaPosicao <= posicaoFinal;
            elevador.style.bottom = terminou ? `${posicaoFinal}px` : `${novaPosicao}px`;
            if (terminou) {
                clearInterval(temporizador)
                atualizarMostrador(andar === 't' ? 'Térreo' : `${andar} Andar`);
                finalizarOperacao();
                tirarDestaqueControle(andar);
            }
        }, 30);
    };

    function aplicarControlesDoElevador() {
        const botoes = document.querySelectorAll('[destino]');
        botoes.forEach(botao => {
            const destino = botao.getAttribute('destino');
            botao.onclick = function() {
                moverElevador(destino);
            };
        })
    };

    criarElevador();
    aplicarControlesDoElevador();
}) ()