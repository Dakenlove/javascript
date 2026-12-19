let numero = document.querySelector('input#num');
let lista = document.querySelector('select#flista');
let res = document.querySelector('div#resultado');
let valores = [];

function adicionar() {
    let n = Number(numero.value);
    if (n < 1 || n > 100 || valores.indexOf(n) != -1) {
        alert('Valor inválido ou já encontarado na lista.');
    } else {
        valores.push(n); // Adiciona o número ao array
        let item = document.createElement('option'); // Cria um elemento opcão
        item.text = `Valor ${n} adicionado.`; // Define o texto do elemento
        lista.appendChild(item); // Adiciona o elemento à lista
    }
}
function finalizar(){
    if (valores.length == 0) {
        alert`Adicione valores antes de finalizar!`
    }else {
        let tot = valores.length
        let maior = valores[0]
        let menor = valores[0]
        let soma = 0
        let media = 0
        for(let pos in valores) {
            soma += valores[pos]
            if (valores[pos] > maior)
                maior = valores[pos]
            if (valores[pos] < menor)
                menor = valores[pos]
        }
        media = soma / tot
        resultado. innerHTML = ''
        resultado.innerHTML += `<p> Ao todo temos ${tot} valores na lista.</p>`
        resultado.innerHTML += `<p> O maior número é ${maior}. </p>`
        resultado.innerHTML += `<p> O menor número é ${menor}. </p>`
        resultado.innerHTML += `<p> A soma dos valores è ${soma}. </p>`
        resultado.innerHTML += `<p> A média dos valores digitados é de ${media}</P>`
    }
}