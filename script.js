let nome1 = prompt("digite seu nome: ").toLowerCase()
let idade1 = prompt("digite sua idade").toLowerCase()
let senha = prompt("digite uma senha: ")
//confirmação do cadastro//
if (idade1 >= 13) {
  alert("foi possivel se cadastrar. idade obrigatoria:13 anos.")
} else{
    alert("não foi possivel se Cadastar. idade obrigatoria:13 anos.")
}
//login do usuário//
let confirmnome = prompt("digite o nome que você ultilizou: ")
let confirmsenha = prompt("digite a senha que ultilizou: ")

if (confirmnome === nome1 && confirmsenha === senha){
    alert(`cadastro foi concluido com sucesso. seja muito bem vindo, ${confirmnome}.
`)
} else{
    alert(`cadastro não foi concluido com sucesso.`)
}
alert (`---cadastro do usuario---
digite seu nome: ${nome1}
digite sua idade: ${idade1}
digite sua senha: ${senha}.`)
alert (`---login do usuario---
digite seu nome: ${nome1}
digite sua idade: ${idade1}
.`)
