'use strict' 
 
const botaoTrocarCor = document.getElementById('trocarCor')

function trocarCor(){
    const cor = document.getElementById('cor').value
console.log(cor)
document.documentElement.style.setProperty('--bg-color', cor)
}
botaoTrocarCor.addEventListener("click", trocarCor);
 
 
