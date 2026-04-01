const contactos= [];
function crearContacto(){
    return{
    nombre : prompt('Ingrese el nombre del contacto'),
    numero : parseInt(prompt('Ingrese el numero')),
}
    
}
function aniadirContacto() 
{
    if(contactos.length >=10)
    {
        alert('Agenda llena');
        return;
        
    }
    
        const contactoNuevo =crearContacto();
    
    const existe = contactos.some(contacto => contacto.nombre === contactoNuevo.nombre);
    if(existe)
    {
        alert('El contacto ya existe');
    }
    else
    {
        contactos.push(contactoNuevo);
        alert('contacto agregado');
    }
}
let opcion;
do
{
opcion= prompt(`1-Añadir contacto
    2- Listar Contactos
    0-Salir`);
    switch(opcion)
    {
        case '1':
            aniadirContacto();
            break;
        case '2':
            console.log(contactos);
    }
}while(opcion !== '0');



//funcion para validar si el contacto existe
 