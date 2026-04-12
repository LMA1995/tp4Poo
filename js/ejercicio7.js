const contactos= [];
const maximo=10;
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
    
    const existe = contactos.some(contacto => contacto.nombre === contactoNuevo.nombre && contacto.numero===contactoNuevo.numero);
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
function buscarContactos()
{
    const alumnoBusqueda = prompt('Ingrese el nombre del Contacto a buscar');
    const contactoEncontrado=contactos.find(contacto => contacto.nombre=== alumnoBusqueda);
    if(!contactoEncontrado)
    {
        alert('El contacto no existe');
    }
    else
    {
        alert(`El contacto fue encontrado: 
            Nombre ${contactoEncontrado.nombre} 
            Numero ${contactoEncontrado.numero}`)
    }
}
function mostrarContactos()
{
    let mensaje= 'Lista de contactos: \n\n';
    for (let i=0; i<contactos.length; i++)
    {
        mensaje+=`${i+1} - ${contactos[i]. nombre} - ${contactos[i].numero}\n`
    }
    alert(mensaje)
}
function eliminarContacto()
{
    const contactoBusqueda= prompt('Ingrese el nombre del contacto').trim() .toLocaleLowerCase();
    const indice =contactos.findIndex(contacto => contacto.nombre.toLocaleLowerCase() ===contactoBusqueda);
    if (indice=== -1)
        {
            alert('El contacto no existe');
        }  
    else
    {
        contactos.splice(indice , 1);
        alert('El contacto fue eliminado');
        mostrarContactos();
    }
}
let opcion;
do
{
opcion= prompt(`1-Añadir contacto
    2- Listar Contactos
    3- Ver Espacios Disponibles
    4- Buscar Contacto
    5- Mostrar contactos
    6- Eliminar contacto
    0-Salir`);
    switch(opcion)
    {
        case '1':
            aniadirContacto();
            break;
        case '2':
           mostrarContactos();
           break;
        case '3':
            alert(`Quedan disponibles ${maximo-contactos.length} espacios`);
            break;
        case '4':
            buscarContactos();
            break;
        case '5':
            mostrarContactos();
            break;
        case '6':
            eliminarContacto();
            break;
    }
}while(opcion !== '0');


 