async function buscarDolar() {

    try {

        const resposta = await fetch(
            "https://economia.awesomeapi.com.br/json/last/USD-BRL"
        );

        const dados = await resposta.json();

        const dolar = dados.USDBRL;

        document.getElementById("valorDolar").textContent =
            parseFloat(dolar.bid).toFixed(2);

        document.getElementById("maiorValor").textContent =
            parseFloat(dolar.high).toFixed(2);

        document.getElementById("menorValor").textContent =
            parseFloat(dolar.low).toFixed(2);

    } catch (erro) {
        console.error("Erro ao buscar cotação:", erro);
    }
}

// Busca ao abrir a página
buscarDolar();

// Atualiza a cada 10 segundos
setInterval(buscarDolar, 10000);
