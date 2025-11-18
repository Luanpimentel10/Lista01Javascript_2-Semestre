let produto = (prompt("digite o nome do produto: "))
let preço = parseFloat(prompt("Digite o preço: "))
let desconto = preço * 0.9
alert("o valor do(a) " + produto + " fica em: " + desconto.toFixed(2))

