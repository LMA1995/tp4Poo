/*Escribe un programa que cree un objeto "cuenta" con las siguientes propiedades:
Una propiedad titular con el valor "Alex".
Una propiedad saldo, teniendo como valor inicial 0.
Un método ingresar() que permita añadir dinero a la cuenta, pasando la cantidad como parámetro
Un método extraer() que permita retirar la cantidad pasada como parámetro.
Un método informar() que retorne la información del estado de la cuenta. 

Utiliza este objeto para mostrar la descripción, ingresar y extraer dinero y volver a mostrar la descripción del estado de la cuenta.*/
const pantalla = document.getElementById("pantalla");
let texto = `<h1>Datos de la cuenta</h1>`;
const cuenta = {
  titular: prompt("Ingrese el nombre del titular"),
  saldo: 0,
  ingresarDinero() {
    const dinero = parseFloat(prompt("Ingrese el monto a depositar"));
    if (dinero > 0) {
      this.saldo += dinero;
    }
    return this.saldo;
  },
  extraerDinero() {
    const monto = parseFloat(prompt("Ingrese el monto a extraer"));
    if (monto > 0) {
      this.saldo -= monto;
    }
    return this.saldo;
  },
  mostrarInfo() {
    for (const propiedad in this) {
      if (typeof this[propiedad] !== "function") {
        texto += `<p>${propiedad} : ${this[propiedad]}</p>`;
      }
    }
  },
};
texto += `<h2>Valores iniciales</h2>`;
cuenta.mostrarInfo();

cuenta.ingresarDinero();
texto += `<h3>Valores Con el deposito de dinero</h3>`;

cuenta.mostrarInfo();

const opcion = prompt("¿Desea extraer dinero? (si/no)");

if (opcion === "si") {
  cuenta.extraerDinero();
  texto += `<h2 >Monto actualizado con la extraccion</h2>`;
  cuenta.mostrarInfo();
}

pantalla.innerHTML = texto;
