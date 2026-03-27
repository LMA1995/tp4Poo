//Crea un objeto llamado auto que tenga algunas características como el color, marca, modelo y si está encendido o apagado. Crea los métodos necesarios para permitir encender y apagar el auto.
const pantalla = document.getElementById("pantalla");
const auto = {
  marca: prompt("Ingrese la marca del auto"),
  modelo: prompt("Ingrese el modelo del auto"),
  anio: parseInt(prompt("Ingrese el año de fabricación")),
  color: prompt('Ingrese el color del auto'),
  llaveColocada: prompt("¿Tiene la llave colocada? escriba si o no"),

  encender() {
    if (
      this.llaveColocada === "si" ||
      this.llaveColocada === "SI" ||
      this.llaveColocada === "Si"
    ) {
      pantalla.innerHTML+=`<p>Auto Encendido</p>`;
    }
  },
  apagar()
  {
    if( this.llaveColocada === "no" ||
      this.llaveColocada === "NO" ||
      this.llaveColocada === "No")
      {
      pantalla.innerHTML+=`<p>Auto Apagado</p>`;
    }
  }
};
let texto = `<h3>Propiedades del Objeto</h3>`;
for (const propiedad in auto) {
  if (typeof auto[propiedad] !== "function") {
    const valor = auto[propiedad];
    texto += `<p>${propiedad} : ${valor}</p>`;
  }
}
pantalla.innerHTML += texto;

console.log(auto);
auto.encender(auto.llaveColocada);
auto.apagar(auto.llaveColocada);
