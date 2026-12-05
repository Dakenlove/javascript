function iniciarContagem() {
    let inicio = document.getElementById('txtn').value;
    let fim = document.getElementById('txtf').value;
    let passo = document.getElementById('txtp').value;
    let resultado = document.getElementById('resultado');

    if (inicio.length <= 0 || fim.length <= 0 || passo.length <= 0) {
        resultado.innerHTML = 'Impossível contar, preencha todos os campos!';
    }
    else {
        resultado.innerHTML = 'Contando: <br>';
        // Lógica para contar os números
        let i = Number(inicio);
        let f = Number(fim);
        let p = Number(passo);
        if (p <= 0) {
            resultado.innerHTML = `Passo inválido! Considerando passo 1 <br>`;
            p = 1;
        }

        if (i < f) {
            // Contagem crescente
            for(let c= i; c <= f; c += p) {
                resultado.innerHTML += `${c} \u{27A1} `; 
            }
        }
        // Contagem regressiva
        else {
            for(let c = i; c >= f; c -= p) {
                resultado.innerHTML += `${c} \u{27A1} `; 
        }
        }
        resultado.innerHTML += `\u{1F51A}`;

    }
}