/*Crear una clase Libro que contenga al menos las siguientes propiedades:
ISBN
Título
Autor
Número de páginas

Crear sus respectivos métodos get y set correspondientes para cada propiedad. Crear el método mostrarLibro() para mostrar la información relativa al libro con el siguiente formato:

“El libro xxx con ISBN xxx creado por el autor xxx tiene páginas xxx”

Crear al menos 2 objetos libros y utilizar el método mostrarLibro();
Por último, indicar cuál de los 2 objetos “libros” tiene más páginas.
*/
const pantalla=document.getElementById('pantalla');
const libro1 = {
    isbn:parseInt(prompt('Ingrese el valor del isbn del libro el mismo debe ser un numero de hasta 13 digitos')),
    titulo: prompt('Ingrese el nombre del libro'),
    autor:prompt('ingrese el nombre del autor'),
    paginas:parseInt(prompt('ingrese la cantidad de paginas del libro')),
        mostrarDatos() {
        let texto = `
            <h2>Datos del primer libro</h2>
        `;

        for (const propiedad in this) {
            if (typeof this[propiedad] !== 'function') {
                texto += `<p>${propiedad}: ${this[propiedad]}</p>`;
            }
        }  
        pantalla.innerHTML=texto;
    },
      compararPaginas(otroLibro) {
        let mensajeComparacion='';
        if (this.paginas > otroLibro.paginas) {
            return `El libro ${this.titulo} tiene más páginas`;
        } else if (this.paginas < otroLibro.paginas) {
          return `El libro ${otroLibro.titulo} tiene más páginas`;
        } else {
            return "Ambos libros tienen la misma cantidad de páginas";
        }
     
    }
  
}
const libro2 = {
    isbn:parseInt(prompt('Ingrese el valor del isbn del libro el mismo debe ser un numero de hasta 13 digitos')),
    titulo: prompt('Ingrese el nombre del libro'),
    autor:prompt('ingrese el nombre del autor'),
    paginas:parseInt(prompt('ingrese la cantidad de paginas del libro')),
        mostrarDatos() {
        let texto2 = `
            <h2>Datos del Segundo libro</h2>
        `;

        for (const propiedad in this) {
            if (typeof this[propiedad] !== 'function') {
                texto2 += `<p>${propiedad}: ${this[propiedad]}</p>`;
            }
        }  
        pantalla.innerHTML+=texto2;
    }
}

libro1.mostrarDatos();
libro2.mostrarDatos();
pantalla.innerHTML+=`<p>${libro1.compararPaginas(libro2)}</p>`
