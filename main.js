let vendaVez, total1, media, contadorPedido

total1 = 0
contadorPedido = 0
vendaVez = Number(prompt("Qual foi o valor da venda?"));
while (vendaVez != 0) {
    total1 = total1 + vendaVez;
    contadorPedido++;
    media = total1 / contadorPedido;
    vendaVez = Number(prompt("Qual foi o valor da venda?"));
}

alert("O valor total de suas vendas foi R$ " + total1);
alert("A media de suas vendas é de R$" + media);