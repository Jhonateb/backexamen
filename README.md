Examen Final - Sistema de Reservas (Backend)

Backend de la aplicación de gestión de reservas de restaurante, desarrollado con Nest.js para el examen final de Desarrollo Web.

Autor: Jhonatan Emanuel Tebalán García

🚀 Tecnologías Utilizadas

Nest.js: Framework de Node.js para construir la API REST.

TypeScript: Lenguaje principal.

TypeORM: ORM para la conexión con la base de datos.

PostgreSQL: Motor de base de datos.

🔧 Instalación y Configuración

Sigue estos pasos para levantar el servidor localmente.

Prerrequisitos

Node.js (v18 o superior)

PostgreSQL (una instancia corriendo localmente)

Pasos

Clonar el repositorio:

git clone [https://github.com/Jhonateb/backexamen.git](https://github.com/Jhonateb/backexamen.git)


Navegar a la carpeta:

cd backexamen


Instalar dependencias:

npm install


Configurar la Base de Datos:

Asegúrate de que tu servicio de PostgreSQL esté corriendo.

Crea una nueva base de datos en PostgreSQL (ej. examendesweb).

Crear el archivo .env:
Crea un archivo llamado .env en la raíz del proyecto y llénalo con tus credenciales de PostgreSQL. Usa el siguiente template:

# .env (Template)

# El host (usualmente 'localhost')
DB_HOST=localhost

# El puerto (usualmente '5432')
DB_PORT=5432

# El usuario de PostgreSQL (usualmente 'postgres')
DB_USER=postgres

# Tu contraseña de PostgreSQL
DB_PASSWORD=admin

# El nombre de la base de datos que creaste
DB_DATABASE=examendesweb


👟 Ejecución

Una vez instalado y configurado, corre el siguiente comando para iniciar el servidor en modo de desarrollo:

npm run start:dev


El servidor se iniciará en http://localhost:3000.

La aplicación usa synchronize: true de TypeORM, por lo que las tablas (mesa, cliente, reserva) se crearán automáticamente en tu base de datos al arrancar el servidor.