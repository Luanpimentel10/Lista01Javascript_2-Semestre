let peso = parseFloat(prompt("Digite o seu peso"))
let altura = parseFloat(prompt("Digite a sua altura: "))
let IMC = peso / (altura*altura)
alert("a sua massa corporal é de: " + IMC.toFixed(2))