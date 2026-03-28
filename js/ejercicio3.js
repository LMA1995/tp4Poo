/*Escribe una clase que permita crear distintos objetos “rectángulos”, con las propiedades de alto y ancho, mas los métodos necesarios para modificar y mostrar sus propiedades, calcular el perímetro y el área
*/
const rectangulo=
{
    base: parseFloat(prompt('Ingrese el valor de la base')),
    altura:parseFloat(prompt('Ingrese el valor de la altura')),
    calcularArea()
    {
        if(this.base>0 && this.altura>0)
        {
            const area=this.base*this.altura;
             alert(`El Area del rectangulo es ${area}`);
        }
       
        
        
    },
    calcularPerimetro()
    {
         if(this.base>0 && this.altura>0)
        {
            const perimetro=2*(this.base + this.altura);
            alert(`El perimetro es ${perimetro}`)
        }
        
    },
    modificarValor()
    {
        const opcion=prompt('¿Desea actualizar los valores del rectangulo');
    switch (opcion) {
    case 'si':
    case 'Si':
    case 'SI':
        this.base=parseFloat(prompt('Ingrese el nuuevo valor de la base'));
        alert(`El nuevo valor de la base es ${this.base}`)
        this.altura=parseFloat(prompt('Ingrese el nuuevo valor de la altura'));
              alert(`El nuevo valor de la altura es ${this.altura}`)
        
        break;
    case 'no':
    case 'No':
    case 'NO':
        alert('Adios')
              
    default:
        break;
}
    }
  
}
rectangulo.calcularArea();
rectangulo.calcularPerimetro();
rectangulo.modificarValor();
rectangulo.calcularArea();
rectangulo.calcularPerimetro();
