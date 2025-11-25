function operar(tipo) {
  let erro = "ERRO";
  buffer_1 = ecra.innerHTML;
  operacao = tipo;

  if (ecra.innerHTML == ".") {
    ecra.innerHTML = erro;
    setTimeout(limpar, 1700);
  }

  else { limpar(); }
}

function finalizar() {
  let erro = "ERRO";
  if (buffer_1 != "-") {
    buffer_2 = parseFloat(ecra.innerHTML);

    if (ecra.innerHTML == ".") {
      ecra.innerHTML = erro;
      setTimeout(limpar, 1700);
    }

    else {
      let resultado;
      switch (operacao) {
        case "+":
          resultado = parseFloat(buffer_1) + buffer_2;
          break;

        case "-":
          resultado = parseFloat(buffer_1) - (buffer_2);
          break;

        case "x":
          resultado = parseFloat(buffer_1) * buffer_2;
          break;

        case "÷":
          resultado = parseFloat(buffer_1) / (buffer_2);
          break;
      }

      if (isNaN(resultado)) { limpar(); }

      else {
        if (!Number.isInteger(resultado)) { resultado = parseFloat(resultado.toFixed(6)); }

        else { resultado; }

        const string_resultado = String(resultado);
        if (string_resultado.length <= 10) { ecra.innerHTML = resultado; }

        else {
          ecra.innerHTML = erro;
          setTimeout(limpar, 1700);
        }
      }
    }
  }
  else {
    ecra.innerHTML = erro;
    setTimeout(limpar, 1700);
  }
}


function teclar(digito) {
  if (digito == "-") {
    if (!ecra.innerHTML.includes("-") && ecra.innerHTML == "") { ecra.innerHTML += digito; }
    else { operar("-") }
  }

  else if (digito == ".") { if (!ecra.innerHTML.includes(".")) { ecra.innerHTML += digito; } }

  else {
    if (ecra.innerHTML.length < 10) { ecra.innerHTML += digito; }
  }
}


function limpar() { ecra.innerHTML = ""; }
