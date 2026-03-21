let numeros = [5, 8, 2, 10, 3];

// Começa achando que o primeiro é o maior
let maiorNumero = numeros[0];

// Passa por cada posição do array
for (let i = 0; i < numeros.length; i++) {
  
  // Se o número atual for maior que o que eu guardei antes...
  if (numeros[i] > maiorNumero) {
    // ...então ele passa a ser o novo maior!
    maiorNumero = numeros[i];
  }
  
}

// Mostra o resultado final
console.log("O maior número é: " + maiorNumero);