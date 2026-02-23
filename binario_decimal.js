const readLine = require('readline');

function binarioParaDecimal(binario){
  if (!/^[01]+$/.test(binario)) {
    throw new Error("Entrada invalida. Use apenas 0 e 1:");
  }

  return binario
    .split('')
    .reduce((acc, digito) => acc * 2 + Number(digito),0);
}


const rl = readLine.createInterface({
	input: process.stdin,
	output: process.stdout
});

rl.question("Digite um numero binario: ", (entrada) => {
  try{
    const resultado = binarioParaDecimal(entrada);
	    console.log(`Decimal: ${resultado}`, "Parabens!");
  } catch (erro) {
    console.log("Erro: ", erro.message);
}

  rl.close();
});
