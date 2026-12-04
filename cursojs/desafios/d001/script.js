function carregar() {
    var msg = document.getElementById("msg")
    var img = document.getElementById("imagem")
    var data = new Date()
    var hora = data.getHours()
    msg.innerHTML = `São ${hora} horas, bom dia!`

    if (hora >= 0 && hora < 12) {
        //Bom dia
        img.src = "manha.jpg"
        msg.innerHTML = `São ${hora} horas da manha, Bom dia!☺ `
        document.body.style.background = "#faec7ee5";

    }else if (hora >= 12 && hora < 18) {
        //Boa tarde
        img.src = "tarde.jpg"
        msg.innerHTML = `São ${hora} horas da tarde, Boa tarde!☻`
        document.body.style.background = '#2a3a99'

    } else {
        //Boa noite
        img.src = 'noite.jpg'
        msg.innerHTML = `São ${hora} horas da noite, Boa noite!♥`
        document.body.style.background = '#5e5e8f'
    }
}
