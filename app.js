"use strict"
import funcionarios from "./funcionarios.json" with {type: "json"}
const container = document.getElementById('funcionarios-container')

function criarCard(srcFuncionario){
    const funcionarioCard = document.createElement('div')
    funcionarioCard.classList.add('funcionario-card')
    const funcionarioDesc = document.createElement('div')
    funcionarioDesc.classList.add('funcionario-text')

    const funcionarioFoto = document.createElement('img')
    const funcionarioNome = document.createElement('h2')
    const funcionarioCargo = document.createElement('p')

    funcionarioNome.textContent = srcFuncionario.nome
    funcionarioCargo.textContent = srcFuncionario.cargo
    funcionarioFoto.src = `./img/${srcFuncionario.imagem}`

    container.appendChild(funcionarioCard)
    funcionarioCard.appendChild(funcionarioFoto)
    funcionarioCard.appendChild(funcionarioDesc)
    funcionarioDesc.appendChild(funcionarioNome)
    funcionarioDesc.appendChild(funcionarioCargo)
}


function loadProfiles() {
    funcionarios.forEach(criarCard)
}

loadProfiles()