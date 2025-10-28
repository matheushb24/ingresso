function comprar() {
    let tipo = document.getElementById('tipo-ingresso');
    let qtd = parseInt(document.getElementById('qtd').value);

    if (tipo.value == 'pista') {
        comprarPista(qtd);
    } else if(tipo.value == ('superior')){
        comprarSuperior(qtd);
    } else {
        comprarInferior(qtd);
    }
}
function comprarPista(qtd) {
    let pistaQtd = parseInt(document.getElementById('qtd-pista').textContent);
    if (qtd > pistaQtd) {
        alert ('Quantidade indisponivel!');
    } else {
        pistaQtd = pistaQtd - qtd;
        document.getElementById('qtd-pista').textContent = pistaQtd;
        alert ('compra realizada com sucesso!');
    }
}

function comprarSuperior(qtd) {
    let superiorQtd = parseInt(document.getElementById('qtd-superior').textContent);
    if (qtd > superiorQtd) {
        alert ('Quantidade indisponivel!');
    } else {
        superiorQtd = superiorQtd - qtd;
        document.getElementById('qtd-superior').textContent = superiorQtd;
        alert ('compra realizada com sucesso!');
    }
}

function comprarInferior(qtd) {
    let inferiorQtd = parseInt(document.getElementById('qtd-inferior').textContent);
    if (qtd > inferiorQtd
    ) {
        alert ('Quantidade indisponivel!');
    } else {
        inferiorQtd = inferiorQtd - qtd;
        document.getElementById('qtd-inferior').textContent = inferiorQtd;
        alert ('compra realizada com sucesso!');
    }
}