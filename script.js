let botao = document.querySelector("button")
let body = document.querySelector("body")

function alterarTema(){
    body.classList.toggle("escuro")
}

botao.addEventListener("click", alterarTema)