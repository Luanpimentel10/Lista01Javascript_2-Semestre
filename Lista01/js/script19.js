let base = parseFloat(prompt("Digite o valor da base do triângulo:"));
let altura = parseFloat(prompt("Digite o valor da altura do triângulo:"));

let hipotenusa = Math.sqrt(base * base + altura * altura);

alert("O valor da hipotenusa é: " + hipotenusa.toFixed(2));
