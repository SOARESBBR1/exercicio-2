const form = document.getElementById("formDoc");
const lista = document.getElementById("lista");

let docs = JSON.parse(localStorage.getItem("docs")) || [];

function salvar() {
    localStorage.setItem("docs", JSON.stringify(docs));
}

function mostrar() {
    lista.innerHTML = "";

    docs.forEach(doc => {
        let arquivoHTML = "";

        if (doc.tipo.includes("image")) {
            arquivoHTML = `<img src="${doc.arquivo}">`;
        } else if (doc.tipo.includes("pdf")) {
            arquivoHTML = `<iframe src="${doc.arquivo}"></iframe>`;
        }

        lista.innerHTML += `
            <div>
                <h3>${doc.titulo}</h3>
                <p>${doc.descricao}</p>
                ${arquivoHTML}
            </div>
        `;
    });
}

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const titulo = document.getElementById("titulo").value;
    const descricao = document.getElementById("descricao").value;
    const arquivo = document.getElementById("arquivo").files[0];

    const reader = new FileReader();

    reader.onload = function() {
        docs.push({
            titulo,
            descricao,
            arquivo: reader.result,
            tipo: arquivo.type
        });

        salvar();
        mostrar();
        form.reset();
    };

    reader.readAsDataURL(arquivo);
});

mostrar();