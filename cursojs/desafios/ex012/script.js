function gerarTabuada() {
    const numero = document.getElementById('numero').value; // Obtém o valor do input em formato de string
    const tabuada = document.getElementById('tabuada'); // obtém o elemento select onde a tabuada será exibida
    if (numero === '' || isNaN(numero)) { // Verifica se o valor do input é vazio ou não é um número
        alert('Por favor, digite um número válido.');
    } else {
        const num = Number(numero); // Converte o valor do input para número
        let c = 1; // Inicializa o contador   
        tabuada.innerHTML = ''; // Limpa o conteúdo do select antes de gerar a nova tabuada
        while (c <= 10) {
            const item  = document.createElement('option'); // Cria um novo elemento option
            item.text = `${num} X ${c} = ${num * c}`;
            tabuada.appendChild(item);
            c++
        }

    }
}   
