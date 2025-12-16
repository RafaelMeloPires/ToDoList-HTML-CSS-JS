
let tarefas = []

function adicionarTarefa() {

    // pegar o id do input e depois pegar o valor digitado .trim() retira os espaços em branco
    const inputTarefa = document.getElementById("inputTarefa") 
    let tarefa = inputTarefa.value.trim()

    const mensagem = document.getElementById("mensagem")
    
    //se o input estiver vazio entao mostre uma mensagem de erro
    if(tarefa == "") {
        let mensagemErro = "Por favor, digite uma tarefa!"
        mensagem.textContent = mensagemErro;
        
        // remove a tarefa caso esteja vazia 
        tarefaLista.removeChild();
        
    }else{
        let mensagemSucesso = "Tarefa adicionada com sucesso!";
        mensagem.textContent = mensagemSucesso;
        tarefas.push(tarefa);
        mostrarTarefas();
    }
    
    inputTarefa.value = ""
}

function mostrarTarefas() {
    // cria um elemento li dentro da ul
    const listaTarefas = document.getElementById("listaTarefas")
    // limpa a lista para nao duplicar as tarefas
    listaTarefas.innerHTML = ""
    
    for(let i = 0; i < tarefas.length; i++) {
        let tarefaLista = document.createElement("li")
        tarefaLista.textContent = tarefas[i]
        
        let botaoRemover = document.createElement("button")
        botaoRemover.className = "remover"
        botaoRemover.textContent = "Remover"
        botaoRemover.onclick = () => removerTarefa(i)

        let botaoEditar = document.createElement("button")
        botaoEditar.className = "editar"
        botaoEditar.textContent = "Editar"
        botaoEditar.onclick = () => editarTarefa(i)

        tarefaLista.appendChild(botaoRemover)
        tarefaLista.appendChild(botaoEditar)
        listaTarefas.appendChild(tarefaLista)
    }
}

function removerTarefa(i) {
    tarefas.splice(i, 1)
    mostrarTarefas()
}

function editarTarefa(i) {
    let novaTarefa = prompt("Edite a tarefa:", tarefas[i])
    if(novaTarefa.trim() !== "") {
        tarefas[i] = novaTarefa
        mostrarTarefas()
    }
}


function limparTarefas() {
    if(tarefas.length === 0) {
        const mensagem = document.getElementById("mensagem")
        mensagem.textContent = "Não há tarefas para limpar!"
        return
    }else{
        tarefas.length = 0
        mostrarTarefas()
        const mensagem = document.getElementById("mensagem")
        mensagem.textContent = "Todas as tarefas foram limpas!"
    }
}



