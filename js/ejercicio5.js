/*Crea una clase llamada Persona que siga las siguientes condiciones:
Sus propiedades son: nombre, edad, DNI, sexo (H hombre, M mujer), peso y altura, año de nacimiento. Si quieres añadir alguna propiedad extra puedes hacerlo.
Los métodos que se debe poder utilizar  son:
mostrarGeneracion: este método debe mostrar un mensaje indicando a qué generación pertenece la persona creada y cual es el rasgo característico de esta generación.

const persona =
{
    apellido: prompt('Ingrese el apellido de la persona'),
    nombre: prompt('Ingrese el nombre de la persona'),
    anioNac: parseInt(prompt('Ingrese el año de nacimiento de la persona')),
    mostrarGeneracion(anioNac)
    {
        let fila='';
        switch (this.anioNac) {
            case (this.anioNac>=1994 && this.anioNac<=2010):
                fila = `
                <tr>
                    <td>Generación Z</td>
                    <td>1994-2010</td>
                    <td>7.800.000</td>
                    <td>Expansión masiva de internet</td>
                    <td>Irreverencia</td>
                </tr>
            `;
              
                break;
        
            default:
                break;
        }
        return fila;

    },
    mostrarDatos()
    {
        for (const propiedad in this) {
            if (typeof propiedad !== 'function')
            {
                texto+= `<p>${propiedad} = ${this.propiedad}`
            }
            
           
            
            
        }
        document.writeln(texto);
    }
}

persona.mostrarDatos();
persona.mostrarGeneracion();*/
const pantalla= document.getElementById('pantalla');
const persona = {
    apellido: prompt('Ingrese el apellido de la persona'),
    nombre: prompt('Ingrese el nombre de la persona'),
    anioNac: parseInt(prompt('Ingrese el año de nacimiento de la persona')),
    dni: Math.floor(Math.random() * 90000000) + 10000000,

    verificarEdad() {
        const anioActual = new Date().getFullYear();
        const edad = anioActual - this.anioNac;

        if (edad >= 18) {
            return `<p>Edad: ${edad} - Mayor de edad ✅</p>`;
        } else {
            return `<p>Edad: ${edad} - Menor de edad ❌</p>`;
        }
    },


    mostrarGeneracion() {
        let fila = '';

        switch (true) {
            case (this.anioNac >= 1994 && this.anioNac <= 2010):
                fila = `
                <tr>
                
                    <td>Generación Z</td>
                    <td>1994-2010</td>
                    <td>7.800.000</td>
                    <td>Expansión masiva de internet</td>
                    <td>Irreverencia 🤪</td>
                    
                </tr>`;
                break;
            case (this.anioNac >= 1981 && this.anioNac <= 1993):
                fila = `
                <tr>
                    <td>Generación Y</td>
                    <td>1981-1993</td>
                    <td>7.200.000</td>
                    <td>Inicio de la digitalización</td>
                    <td>Frustracion 🥶</td>
                </tr>`;
                break;
            case (this.anioNac >= 1969 && this.anioNac <= 1980):
                fila = `
                <tr>
                    <td>Generación X</td>
                    <td>1969-1980</td>
                    <td>9.300.000</td>
                    <td>Crisis del 73 y transición española </td>
                    <td>Obsesion por el exito 😎</td>
                </tr>`;
                break;
            case (this.anioNac >= 1949 && this.anioNac <= 1968):
                fila = `
                <tr>
                    <td>Baby boom</td>
                    <td>1949-1968</td>
                    <td>12.200.000</td>
                    <td>Paz y explosion demografica</td>
                    <td>Ambicion 🤑</td>
                </tr>`;
                break;
            case (this.anioNac >= 1930 && this.anioNac <= 1948):
                fila = `
                <tr>
                    <td>Silent Generation</td>
                    <td>1930-1948</td>
                    <td>6.300.000</td>
                    <td>Conflictos Belicos</td>
                    <td>Austeridad 😐</td>
                </tr>`;
                break;

            default:
                fila = `
                <tr>
                    <td colspan="5">Generación no definida</td>
                </tr>`;
        }

        return fila;
    },

    mostrarDatos() {
        let texto = `
            <h2>Datos de la persona</h2>
        `;

        for (const propiedad in this) {
            if (typeof this[propiedad] !== 'function') {
                texto += `<p>${propiedad}: ${this[propiedad]}</p>`;
            }
        }
        texto+=this.verificarEdad();

        texto += `
            <table border="1">
                <thead>
                    <tr>
                        <th>Generación</th>
                        <th>Periodo</th>
                        <th>Población</th>
                        <th>Contexto</th>
                        <th>Rasgo</th>
                    </tr>
                </thead>
                <tbody>
                    ${this.mostrarGeneracion()}
                </tbody>
            </table>
        `;
        

       pantalla.innerHTML=texto;
    }
};

// 🔥 Llamada correcta
persona.mostrarDatos();