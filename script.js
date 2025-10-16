// =============================== ( crtl + ; == comentario )
// EsToDoList - CRUD básico de tarefas
// Objetivo: Aprender JavaScript com exemplos básicos
// ===============================

// 1. Selecionar os elementos da página
const campoNovaTarefa = document.getElementById('nova-tarefa-input') 
console.log(campoNovaTarefa)
const botaoAdicionar = document.getElementById('adicionar-btn')
console.log(botaoAdicionar)
const listaTarefas = listdocument.getElementById('lista-tarefas')
const campoPesquisa = document.getElementById('pesquisa-input')
const seletorFiltro = document.getElementById('filtro-select')

// Array principal que armazenará todas as tarefas 
let tarefas = []

// 2. Função para carregar tarefas salvas no navegador (localStorage)
function carregarTarefasSalvas(){
    const tarefasSalvas = localStorage.getItem('tarefas')
    if (tarefasSalvas){
        tarefas = JSON.parse(tarefasSalvas) // convert o texto para arrey 
        exibirTarefas(tarefas)
    }
}

// 3. Função que ira salvar as tarefas no navegador 
function salvarTarefas(){
    localStorage.setItem('tarefas',JSON.stringify(tarefas))
}

// 4. Função para adicionar uma nova tarefa
function adicionarTarefa(){
    let textoTarefa = campoNovaTarefa.velue.trim() //remove espaços em branco

    if (textoTarefa === ""){
        alert('Digite uma nova tarefa antes de adicionar!')
        return
    }

    const novaTarefa = {
        id: Date.now (),
        text: textoTarefa, 
        concluida: false 
    }

    // Adicionamos a nova tarefa ao array e salvamos no navegador  
    tarefas.push(novaTarefa)
    salvarTarefas()
    
    // Atualizamos a lista de tarefas 
    exibirTarefas(tarefas)

    // Limpamos o campo de texto
    campoNovaTarefa.value = ''
}

// 5. Função para mostrar as tarefas no navegador
function exibirTarefas(listaParaMostrar){
    // Limpar as tarefas antes de exibir
    listaTarefas.innerHTML = ''

    // estrutura de repetição para adicionar novas tarefas
    for (let tarefa of listaParaMostrar){
        
        // Criar um <li>para cada tarefa
        const item = document.createElement('li')
        item.className = 'flex justify-between items-center p-3 border rounded-lg shadow-sm bg-gray 50 hover:bg-gray-100 trasition'

        // Adicionamos a classe 'concluida' se estiver marcada
        if (tarefa.concluida) {
            item.classList.add('concluida')
        }

        // Criar um span para o texto de tarefa
        const textoTarefa = document.createElement('span')
        textoTarefa.textContent = tarefa.texto
        textoTarefa.className = 'tarefa-texto flex-grow cursor-pointer'
        textoTarefa.onclick = function () {
            alternarConclusao(tarefa.id)
        }

        // Criar os botões de editar e excluir
        const botoes = document.createElement ('div')
        botoes.className = 'flex space-x-2'

        const botaoEditar = document.createElement ('button')
        botaoEditar.className = 'px-2 py-1 bg-yellow-400 hover:bg-yellow-500 text-white rounded'
        botaoEditar.textContent = '✏'
        botaoEditar.onclick = function() {
            editarTarefa(tarefa.id)
        }

        const botaoExcluir = document.createElement ('button')
        botaoExcluir.className = 'px-2 py-1 bg-red-400 hover:bg-red-500 text-white rounded'
        botaoExcluir.textContent = ''
        botaoExcluir.onclick = function() {
            excluirTarefa(tarefa.id)
        }

        // Montagem do elemento de tarefa
        botoes.appendChild(botaoEditar)
        botoes.appendChild(botaoExcluir)
        item.appendChild(textoTarefa)
        item.appendChild(botoes)
        listaTarefas.appendChild(item)
    }

}