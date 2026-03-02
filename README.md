# Ejercicio Práctico - MiniShop con Express y Handlebars

## Servidor web con Express y Handlebars

Se creó una aplicación web usando Node.js con Express y el motor de plantillas Handlebars. La aplicación muestra productos, una página de información, un formulario de contacto y valida los métodos HTTP permitidos.

Para esto se utilizaron:

**express** → framework web para Node.js
**express-handlebars** → motor de plantillas dinámicas
**Bootstrap** → estilos CSS (CDN)



## 1. Inicializar proyecto Node

Primero abrí la terminal dentro de la carpeta `modulo-06-05` y ejecuté:

npm init -y

Esto creó automáticamente el archivo `package.json` que contiene la configuración del proyecto.

![Instalar dependencias](public/img/01.1.instalar-dependencias.png)



## 2. Instalar paquetes externos

Luego instalé los paquetes necesarios:

npm i express express-handlebars

Con esto se creó la carpeta `node_modules` y el archivo `package-lock.json`.

![Instalar dependencias](public/img/01.2.instalar-dependencias.png)



## 3. Crear estructura de carpetas

![Estructura de carpetas](public/img/02.estructuras-vsc.png)



## 4. Crear el servidor (index.js)

Creé el archivo `index.js` con la configuración de Express y Handlebars:

![Código servidor](public/img/03.codigo-servidor.png)

Se configuró:
* Express en el puerto 3000
* Motor de plantillas Handlebars
* Rutas GET y POST
* Archivos estáticos desde la carpeta `public`
* Helper personalizado `mayusculas`
* Validación de métodos HTTP (405 para métodos no permitidos)



## 5. Crear el layout principal

En `views/layouts/main.handlebars` creé la estructura base HTML:

![Layout main](public/img/04.layout-main.png))

El layout incluye:
* Doctype y estructura HTML
* Bootstrap CDN
* CSS personalizado
* Navbar y footer con partiales
* `{{{body}}}` para insertar contenido dinámico



## 6. Crear partiales

### Navbar (views/partials/navbar.handlebars)

![Navbar](public/img/05.partials-navbar.png)

Menú de navegación con enlaces a todas las páginas.


### Footer (views/partials/footer.handlebars)

![Footer](public/img/06.partials-footer.png)

Pie de página con información de la tienda.



## 7. Crear vistas

### Home (views/home.handlebars)

![Home](public/img/07.views-home.png)

Página principal con:
* Nombre y mensaje de bienvenida (datos dinámicos)
* Lista de productos usando `{{#each}}`
* Condicional `{{#if disponible}}` para mostrar estado (En stock / Agotado)


### About (views/about.handlebars)

![About](public/img/08.views-about.png)

Página de información con:
* Descripción de la tienda
* Imagen desde `public/img/`


### Contact (views/contact.handlebars)

![Contact](public/img/09.views-contact.png)

Formulario con:
* Campo de nombre
* Campo de mensaje
* Botón enviar (POST a `/contact`)


### Success (views/success.handlebars)

![Success](public/img/10.views-sucess.png)

Página de confirmación:
* Muestra dinámicamente el nombre de quien envió el formulario
* Enlace para volver al inicio



## 8. Crear archivo CSS

En `public/css/style.css` agregué estilos personalizados:

![Style CSS](public/img/11.style-css.png)



## 9. Agregar script start

Modifiqué el `package.json` para poder iniciar con NPM

![Prueba script](public/img/12.1.prueba-script.png)
![Prueba script ejecutar](public/img/12.2.prueba-ejecutar.png)



## 10. Buenas prácticas

Finalmente comprobé que el proyecto funcione correctamente solo ejecutando:

npm install
npm start

Esto demuestra que cualquier persona puede descargar el proyecto y ejecutarlo sin configurar nada manualmente.


## 11. Pruebas de funcionamiento

### Página Home 

Se muestra el nombre de la tienda, mensaje de bienvenida y lista de productos con estado (En stock / Agotado).

![Home](public/img/13.1.local-3000.png)


### Página About

Se muestra la descripción y la imagen cargada desde public/img/.

![About](public/img/13.2.about-3000.png)


### Página Contact

Formulario funcional listo para enviar datos.

![Contact](public/img/13.3.contact-3000.png)


### Formulario enviado (Success)

Muestra el nombre ingresado dinámicamente después de enviar el formulario.

![Success](public/img/13.4.succes-3000.png)



## 12. Validación de métodos HTTP (405)

Se validó que métodos no permitidos respondan con código 405:

Usando Thunder Client, intenté usar PUT /about y el servidor respondió correctamente:

![Método no permitido](public/img/14.metodo-no-permitido.png)

Status: 405 Method Not Allowed
Response: "Método no permitido"



## Archivos del proyecto

* **index.js**: servidor principal con rutas

* **package.json**: configuración del proyecto y dependencias

* **package-lock.json**: versiones exactas instaladas

* **node_modules/**: librerías instaladas automáticamente

* **views/**: plantillas Handlebars

* **layouts/**: layout principal

* **partials/**: componentes reutilizables

* **home.handlebars**: página inicio

* **about.handlebars**: página información

* **contact.handlebars**: página contacto

* **success.handlebars**: página confirmación

* **public/**: archivos estáticos

* **css/style.css**: estilos personalizados

* **img/**: imágenes de la tienda y capturas del desarrollo



## Autor

Patricio Valenzuela



## Repositorio GitHub

https://github.com/PATRICIORVH/modulo-06-05