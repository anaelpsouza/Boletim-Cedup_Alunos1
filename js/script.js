function boletim() {
    const nome = document.getElementById('nome').value;
    const nota1 = document.getElementById('nota1').value;
    const nota2 = document.getElementById('nota2').value;
    const faltas = document.getElementById('faltas').value;

    const media = (parseFloat(nota1) + parseFloat(nota2)) / 2;
    const qtdFaltas = parseInt(faltas);

    const resultado = document.getElementById('resultado');

    if (media >= 6.0 && qtdFaltas <= 100) {
        resultado.innerHTML = `${nome} com média ${media.toFixed(1)}, ${qtdFaltas} faltas, está <strong>Aprovado!</strong>`;
    } else if (media < 6.0 && qtdFaltas <= 100) {
        resultado.innerHTML = `${nome} com média ${media.toFixed(1)}, ${qtdFaltas} faltas, está em <strong>Recuperação!</strong>`;
    } else {
        resultado.innerHTML = `${nome} com média ${media.toFixed(1)}, ${qtdFaltas} faltas, está <strong>Reprovado por Faltas!</strong>`;
    }
}