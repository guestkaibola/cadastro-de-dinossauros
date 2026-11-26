
const alunos = [
    { nome: "Tiranossauro Rex", curso: "Cretáceo" },
    { nome: "Tricerátops", curso: "Cretáceo" },
    { nome: "Estegossauro", curso: "Jurássico" }
];

const formulario = document.getElementById("formAluno");
const campoNome = document.getElementById("nome");
const campoCurso = document.getElementById("curso");
const corpoTabela = document.getElementById("corpoTabela");

function exibir() {
    corpoTabela.innerHTML = "";

    for (let posicao = 0; posicao < alunos.length; posicao++) {
        const aluno = alunos[posicao];

        corpoTabela.innerHTML += `
            <tr>
                <td>${posicao + 1}</td>
                <td>${aluno.nome}</td>
                <td><span class="periodo">${aluno.curso}</span></td>
            </tr>
        `;
    }
}

exibir();

formulario.addEventListener("submit", function(evento) {
    evento.preventDefault();

    const aluno = {
        nome: campoNome.value.trim(),
        curso: campoCurso.value.trim()
    };

    if (!aluno.nome || !aluno.curso) return;

    alunos.push(aluno);
    exibir();
    formulario.reset();
    campoNome.focus();
});
