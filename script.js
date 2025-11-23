let cardcontainer = document.querySelector(".card-container");

let dados = [];

// Carrega data.json assim que a página abre
fetch("data.json")
    .then(response => response.json())
    .then(json => {
        dados = json;
        renderizarCards (dados);
    });

    function renderizarCards( dados ){
        for ( let,dado of dados )
        {
            let article = document.createElement( "article");
            article.classList.add("card");
            
        }
    }

// Ativa o botão de busca
document.getElementById("botao-busca").addEventListener("click", iniciarBusca);

async function iniciarBusca() {
    const campo = document.getElementById("campoBusca");
    const termo = campo.value.toLowerCase();
    const resultado = document.getElementById("resultado");

    resultado.innerHTML = ""; // limpar resultados

    // Se campo vazio → não faz busca
    if (termo.trim() === "") {
        resultado.innerHTML = "<p>Digite algo para buscar.</p>";
        return;
    }

    // Filtra linguagens
    const filtrados = dados.filter(item =>
        item.nome.toLowerCase().includes(termo)
    );

    if (filtrados.length === 0) {
        resultado.innerHTML = "<p>Nenhum resultado encontrado.</p>";
        return;
    }

    // Exibe cada resultado
    filtrados.forEach(item => {
        resultado.innerHTML += `
            <article>
                <a href="${item.link}" target="_blank">
                    <h2>${item.nome}</h2>
                </a>
                <p>${item.descricao}</p>
                <p><strong>Autor:</strong> ${item.autor}</p>
            </article>
        `;
    });
}
