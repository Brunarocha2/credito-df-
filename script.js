function salvarProposta() {

    let nome = document.getElementById("nome").value;
    let valor = document.getElementById("valor").value;

    if (nome === "" || valor === "") {
        alert("Preencha todos os campos!");
        return;
    }

    let propostas = JSON.parse(localStorage.getItem("propostas")) || [];

    propostas.push({
        nome: nome,
        valor: valor
    });

    localStorage.setItem("propostas", JSON.stringify(propostas));

    alert("Proposta salva com sucesso!");

    window.location.href = "listagem.html";
}

function carregarPropostas() {

    let lista = document.getElementById("lista");

    if (!lista) {
        return;
    }

    let propostas = JSON.parse(localStorage.getItem("propostas")) || [];

    lista.innerHTML = "";

    propostas.forEach((proposta, index) => {

        lista.innerHTML += `
        <div style="background:white;padding:15px;margin-bottom:10px;border-radius:8px;border:1px solid #ddd;">
            <h3>${proposta.nome}</h3>
            <p>Valor: R$ ${proposta.valor}</p>

            <button onclick="editarProposta(${index})">
                Editar
            </button>

            <button onclick="excluirProposta(${index})">
                Excluir
            </button>
        </div>
        `;
    });
}

function excluirProposta(index) {

    if (confirm("Deseja realmente excluir esta proposta?")) {

        let propostas = JSON.parse(localStorage.getItem("propostas")) || [];

        propostas.splice(index, 1);

        localStorage.setItem("propostas", JSON.stringify(propostas));

        carregarPropostas();
    }
}

function editarProposta(index) {

    localStorage.setItem("indiceEdicao", index);

    window.location.href = "editar.html";
}

carregarPropostas();