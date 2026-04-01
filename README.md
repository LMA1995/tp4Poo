# 📘 Prácticas de JavaScript - POO

Este proyecto contiene una serie de ejercicios prácticos realizados en **JavaScript** utilizando **Programación Orientada a Objetos (POO)** con objetos de **notación literal**.

## 🧠 Contenidos trabajados

* Creación de objetos
* Métodos dentro de objetos
* Manipulación de arrays
* Uso de `prompt` y `alert`
* Estructuras de control (`if`, `switch`, `do...while`)
* Interacción básica con el DOM (`innerHTML`)

---

## 📂 Estructura del proyecto

* `index.html` → estructura básica de la página
* `app.js` → lógica de todos los ejercicios

---

## 🧩 Ejercicios incluidos

### 🚗 1. Objeto Auto

Se crea un objeto con propiedades como:

* color
* marca
* modelo
* estado (encendido/apagado)

Métodos:

* `encender()`
* `apagar()`

---

### 💳 2. Cuenta Bancaria

Objeto `cuenta` con:

* titular
* saldo

Métodos:

* `ingresar(cantidad)`
* `extraer(cantidad)`
* `informar()`

---

### 📐 3. Rectángulo

Objeto con:

* alto
* ancho

Métodos:

* calcular área
* calcular perímetro
* mostrar datos
* modificar valores

---

### 📦 4. Productos

Se crean múltiples objetos `producto` con:

* código
* nombre
* precio

Se almacenan en un array y se muestran con un método.

---

### 👤 5. Persona y Generaciones

Objeto con propiedades como:

* nombre
* edad
* DNI
* sexo
* peso
* altura
* año de nacimiento

Métodos:

* `mostrarGeneracion()`
* `esMayorDeEdad()`
* `mostrarDatos()`
* `generaDNI()`

---

### 📚 6. Libros

Objeto `libro` con:

* ISBN
* título
* autor
* número de páginas

Método:

* `mostrarLibro()`

Se comparan libros para determinar cuál tiene más páginas.

---

### 📒 7. Agenda Telefónica

Sistema de gestión de contactos con:

#### 📌 Características:

* Un contacto tiene:

  * nombre
  * teléfono
* No se permiten contactos con el mismo nombre
* Capacidad máxima por defecto: 10 contactos

#### ⚙️ Funcionalidades:

* Añadir contacto
* Verificar si existe
* Listar contactos
* Buscar contacto
* Eliminar contacto
* Verificar si la agenda está llena
* Mostrar espacios disponibles

#### 🖥️ Interacción:

Se utiliza un menú interactivo mediante `prompt` para ejecutar las acciones.

---

## ▶️ Cómo ejecutar

1. Abrir el archivo `index.html` en el navegador
2. El programa se ejecuta automáticamente
3. Interactuar mediante los cuadros de diálogo (`prompt`)

---

## ⚠️ Consideraciones

* Los datos se almacenan en memoria (no persisten al recargar)
* Algunas salidas se muestran en consola (F12)
* Otras se muestran en pantalla usando el DOM

---

## 🚀 Posibles mejoras

* Reemplazar `prompt` por inputs en HTML
* Validaciones más estrictas
* Persistencia con LocalStorage
* Interfaz gráfica más amigable

---

## 👨‍💻 Autor

Trabajo práctico realizado como parte del aprendizaje de JavaScript y POO.
