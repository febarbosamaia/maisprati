const modal = document.getElementById("colecao");

const abrir = document.getElementById("sobre-colecao");

const fechar = document.getElementById("fecharModal");

abrir.addEventListener("click", function () {
    modal.style.display = "flex";
});

fechar.addEventListener("click", function () {
    modal.style.display = "none";
});
const formCep = document.getElementById("formCep");
const cep = document.getElementById("cep");
const resultado = document.getElementById("resultado");

formCep.addEventListener("submit", async function(event) {
    event.preventDefault();

    const valorCep = cep.value.replace("-", "");

    const resposta = await fetch(`https://viacep.com.br/ws/${valorCep}/json/`);

    const dados = await resposta.json();
     if (dados.erro) {
        resultado.innerHTML = `
            <p>CEP não encontrado. Verifique o número digitado.</p>
        `;
        return;
    }

    let valorEntrega;

    if (dados.uf === "RS") {
        valorEntrega = "R$ 10,00";
    } else {
        valorEntrega = "R$ 20,00";
    }

    resultado.innerHTML = `
        <p><strong>Rua:</strong> ${dados.logradouro}</p>
        <p><strong>Bairro:</strong> ${dados.bairro}</p>
        <p><strong>Cidade:</strong> ${dados.localidade}</p>
        <p><strong>Estado:</strong> ${dados.uf}</p>
        <p><strong>Valor estimado da entrega:</strong> ${valorEntrega}</p>
    `;
});
const formContato = document.getElementById("formContato");

formContato.addEventListener("submit", function(event){
    event.preventDefault();

    alert("Mensagem enviada com sucesso!");

    formContato.reset();
});