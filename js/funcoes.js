function adicionar(produto) {
    const qtd = document.getElementById('qtd_' + produto);
    const preco = document.querySelector('#valor_' + produto + ' .preco-valor');
    const total = document.getElementById('total_' + produto);

    let quantidade = parseInt(qtd.innerText);
    let valorUnitario = parseFloat(preco.innerText.replace('R$', '').replace('.', '').replace(',', '.'));

    quantidade++;
    qtd.innerText = quantidade;

    let valorTotal = quantidade * valorUnitario;
    total.innerText = valorTotal.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });

    atualizarSubtotal();
}

function retirar(produto) {
    const qtd = document.getElementById('qtd_' + produto);
    const preco = document.querySelector('#valor_' + produto + ' .preco-valor');
    const total = document.getElementById('total_' + produto);

    let quantidade = parseInt(qtd.innerText);
    let valorUnitario = parseFloat(preco.innerText.replace('R$', '').replace('.', '').replace(',', '.'));

    if (quantidade > 0) {
        quantidade--;
        qtd.innerText = quantidade;

        let valorTotal = quantidade * valorUnitario;
        total.innerText = valorTotal.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        });
    }

    atualizarSubtotal();
}

function atualizarSubtotal() {
    let subtotais = document.querySelectorAll('[id^="total_"]');
    let subtotal = 0;

    subtotais.forEach(item => {
        let valorTexto = item.innerText.replace('R$', '').replace(/\./g, '').replace(',', '.');
        subtotal += parseFloat(valorTexto);
    });

    document.querySelector('footer span').innerHTML = `<i class="bi bi-coin"></i> Subtotal = ${subtotal.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    })}`;
}

function somenteNumeros(n) {
    return n.replace(/\D/g, '');
}