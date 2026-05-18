# Radio Deportes - API REST Premier League

API REST para la administración de datos de los mejores futbolistas de la Premier League en los últimos 20 años.

## Instalación

1. Descomprimir el archivo .zip
2. Acceder al directorio del proyecto
3. Instalar dependencias:
   ```bash
   npm install
   ```

## Configuración importante

### MongoDB Atlas
Antes de ejecutar la aplicación, debe:

1. Crear una cuenta en [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Crear un clúster
3. Crear una base de datos llamada `premierleague`
4. Crear una colección llamada `best_players`
5. Obtener la URI de conexión
6. **ACTUALIZAR** la URI en el archivo `src/common/db.js`:
   ```javascript
   const MONGODB_URI = 'su_uri_aqui';
   ```

## Ejecución

Para iniciar el servidor con monitoreo automático:

```bash
npm start
```

El servidor correrá en `http://localhost:3000` (o en los puertos 3001 o 4000 si están disponibles).

## Estructura del proyecto

```
rd-premier-league-api/
├── src/
│   ├── common/
│   │   └── db.js                 # Conexión a MongoDB Atlas
│   └── players/
│       ├── playerSchema.js       # Schema del modelo Player
│       ├── playerController.js   # Controladores REST
│       └── playerRouter.js       # Enrutador personalizado
├── index.js                      # Archivo principal
├── package.json                  # Dependencias
└── package-lock.json
```

## Endpoints disponibles

### 1. Crear un jugador (POST)
```
POST /player
Content-Type: application/json

{
    "name": "Cristiano Ronaldo",
    "country": "Portugal",
    "age": 39,
    "lastEnglishTeam": "Manchester United",
    "isRetired": false,
    "position": "Delantero",
    "isFACupWinner": true,
    "weightInKilos": 84,
    "heightInCentimeters": 187
}
```
Respuesta: HTTP 201 (Creado)

### 2. Obtener todos los jugadores (GET)
```
GET /players
```
Respuesta: HTTP 200 - Array de jugadores

### 3. Obtener jugador por ID (GET)
```
GET /player/{id}/get
```
Respuesta: HTTP 200 - Jugador encontrado o HTTP 404 - No encontrado

### 4. Actualizar jugador (PUT)
```
PUT /player/{id}/update
Content-Type: application/json

{
    "age": 40,
    "isRetired": true
}
```
Respuesta: HTTP 200 - Actualizado o HTTP 404 - No encontrado

### 5. Eliminar jugador (DELETE)
```
DELETE /player/{id}/delete
```
Respuesta: HTTP 200 - Eliminado o HTTP 404 - No encontrado

## Requisitos cumplidos

✅ Lenguaje: JavaScript (Node.js)
✅ Dependencias: Express, MongoDB Driver, CORS
✅ Arquitectura: REST con controladores y enrutador
✅ Base de datos: MongoDB Atlas
✅ Funciones asíncronas con async/await
✅ Manejo de errores HTTP 200, 201, 404, 500
✅ Transformación correcta de ObjectId
✅ Cierre de conexiones con finally
✅ Estructura de directorios organizada
✅ Package.json configurado correctamente
✅ Ruta principal GET

## Notas importantes

- Todas las funciones abren y cierran su propia conexión
- Los errores de transformación de ID son capturados con try-catch
- Las operaciones retornan códigos HTTP apropiados
- El servidor se reinicia automáticamente al detectar cambios (--watch)
- CORS está habilitado para permitir consultas desde aplicaciones web
