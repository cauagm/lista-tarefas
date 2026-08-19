let tarefas = [];

const barraTarefas = document.getElementById("barra-tarefas");
const botaoAdicionar = document.querySelector("#adicionar-tarefa button");
const listaTarefas = document.getElementById("tarefas");

let tarefasSalvas = localStorage.getItem("tarefas");
if (tarefasSalvas) {
    tarefas = JSON.parse(tarefasSalvas);
    atualizarLista();
}

botaoAdicionar.addEventListener("click", function() {
    const tarefa = barraTarefas.value.trim();
    if (tarefa !== "") {
        tarefas.push(tarefa);
        barraTarefas.value = "";
        atualizarLista();
        salvarTarefas();
    }
});

function atualizarLista() {
    listaTarefas.innerHTML = "";
    tarefas.forEach((tarefa, index) => {
        const li = document.createElement("li");
        li.classList.add("aparecer");
        li.textContent = tarefa;

        const botaoRemover = document.createElement("button");
        botaoRemover.textContent = "Remover";
        botaoRemover.addEventListener("click", function() {
            tarefas.splice(index, 1);
            atualizarLista();
            salvarTarefas();
        });

        li.appendChild(botaoRemover);
        listaTarefas.appendChild(li);
    });
}

function salvarTarefas() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}


