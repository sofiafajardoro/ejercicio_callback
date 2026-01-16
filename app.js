function validar_numero(callback) {
  let dato = prompt("Ingrese un número:");

  if (!isNaN(dato) && dato !== "") {
    callback("Correcto: ingresó un número válido.");
  } else {
    callback("Error: usted ingresó caracteres incorrectos.");
  }
}

validar_numero(function (mensaje) {
  console.log(mensaje);
});

function calcular_y_avisar_despues(numero, callback) {
  let suma = 0;

  for (let i = 1; i <= numero; i++) {
    if (i % 2 !== 0) {
      suma += i;
    }
  }

  setTimeout(() => {
    callback(suma);
  }, 5000);
}


calcular_y_avisar_despues(10, function (resultado) {
  console.log(
    `El valor de la sumatoria es ${resultado}. Este resultado se obtuvo hace 5 segundos`
  );
});


function calcular_y_avisar_dependiendo(numero, callback, callback_error) {
  let suma = 0;

  for (let i = 1; i <= numero; i++) {
    suma += i;
  }

  if (suma < 1000) {
    callback(`Las sumatorias sucesivas de número es ${suma}`);
  } else {
    callback_error(
      `Error: el número sobrepasa el objetivo de la función. Resultado: ${suma}`
    );
  }
}

calcular_y_avisar_dependiendo(
  20,
  function (mensaje) {
    console.log(mensaje);
  },
  function (mensajeError) {
    console.log(mensajeError);
  }
);

