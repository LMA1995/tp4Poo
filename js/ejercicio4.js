/*Escribe una clase Producto para crear objetos. Estos objetos, deben presentar las propiedades código, nombre y precio, además del método imprime datos, el cual escribe por pantalla los valores de sus propiedades.
Posteriormente, cree tres instancias de este objeto y guárdalas en un array.
Por último, utilice el método imprime datos para mostrar por pantalla los valores de los tres objetos instanciados.

const producto1=
{
    codigo: prompt('Ingrese el codigo del producto'),
    nombre: prompt('Ingres el nombre del producto'),
    precio: parseFloat(prompt('Ingrese el precio del producto')),
    mostrarDatos()
    {
        let texto=`<h2>Propiedades del producto</h2>`
        for (const propiedad in this) {
            if (typeof this[propiedad] !== 'function')
            {
                texto+= `<p>${propiedad} = ${this[propiedad]}</p>`
            }
            
          
        }
        document.body.innerHTML+= texto;
    }
}*/
function crearProducto() {
    return {
        codigo: prompt('Ingrese el codigo del producto'),
        nombre: prompt('Ingrese el nombre del producto'),
        precio: parseFloat(prompt('Ingrese el precio del producto')),

        mostrarDatos() {
            let texto = `<h2>Propiedades del producto</h2>`;
            
            for (const propiedad in this) {
                if (typeof this[propiedad] !== 'function') {
                    texto += `<p>${propiedad} = ${this[propiedad]}</p>`;
                }
            }

            document.writeln(texto);
        }
    };
}
const producto1=crearProducto();
const producto2=crearProducto();
const producto3=crearProducto();

const productos = [
    producto1,
    producto2,
    producto3
];
productos.forEach(producto =>producto.mostrarDatos());