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
        
    }
  
}
rectangulo.calcularArea();
rectangulo.calcularPerimetro();