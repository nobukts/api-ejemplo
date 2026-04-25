# Backend - Ejemplo de Express.js + Node

Este proyecto es un backend muy simple para practicar peticiones HTTP.
La idea es tener un servidor pequeño, fácil de leer, y que funcione sin base de datos para enfocarse en lo importante: entender cómo enviar y recibir datos por HTTP.

## ¿Qué está haciendo este código?

Todo está en un solo archivo: `index.js`.

1. Levanta un servidor con Express en el puerto 4000.
2. Activa CORS para permitir peticiones desde orígenes locales configurados:
   - http://localhost:5173 (Vite)
   - http://127.0.0.1:5173
   - http://localhost:3000
   - http://127.0.0.1:3000
3. Usa `express.json()` para poder leer cuerpos JSON en peticiones POST.
4. Crea un arreglo global llamado `productos` que simula una base de datos en memoria.
5. Expone dos endpoints:
   - `GET /api/productos`: devuelve la lista completa.
   - `POST /api/productos`: agrega un nuevo producto al arreglo.

## Importante sobre la "persistencia"

Los datos viven solo en memoria.
Si apagas el servidor y lo vuelves a levantar, el arreglo vuelve a su estado inicial.
Esto está hecho a propósito para un primer ejemplo educativo.

## Requisitos

- Node.js (idealmente versión 18 o superior)

## Cómo ejecutarlo

1. Abre una terminal en esta carpeta.
2. Instala dependencias:

```bash
npm install express cors
```

3. Inicia el servidor:

```bash
node index.js
```

4. Si todo va bien, verás algo como:

Servidor corriendo en http://localhost:4000

## Cómo probar la API rápido

### Obtener productos

```bash
curl http://localhost:4000/api/productos
```

### Crear producto

```bash
curl -X POST http://localhost:4000/api/productos \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Auriculares","precio":39.99,"categoria":"Audio"}'
```

Con eso ya tienes un backend base para practicar creación y consumo de APIs sin complicarte con base de datos todavía.

## Tutorial: probar la API con Insomnia

### 1) Instalación de Insomnia

1. Entra a la web oficial de Insomnia: https://insomnia.rest/download
2. Descarga la versión para tu sistema operativo.
3. Ejecuta el instalador y completa la instalación con la configuración por defecto.
4. Abre Insomnia.

Nota: no es obligatorio crear cuenta para hacer pruebas básicas locales.

### 2) ¿Cómo funciona Insomnia?

Insomnia es un cliente para APIs. Te permite enviar peticiones HTTP y ver respuestas sin escribir código.

Cuando haces una petición en Insomnia, siempre estás definiendo estos elementos:

1. Método HTTP: por ejemplo GET o POST.
2. URL: la dirección del endpoint, por ejemplo http://localhost:4000/api/productos.
3. Headers (opcional): información adicional. Para enviar JSON se usa Content-Type: application/json.
4. Body (opcional): los datos que envías, sobre todo en POST.

La respuesta del servidor te muestra:

1. Status code: por ejemplo 200 (ok), 201 (creado), 400 (error de datos).
2. Body de respuesta: normalmente en formato JSON.
3. Tiempo de respuesta y tamaño.

### 3) Preparar el backend antes de probar

1. Asegúrate de tener el servidor ejecutándose con node index.js.
2. Verifica en consola el mensaje: Servidor corriendo en http://localhost:4000.

### 4) Probar GET /api/productos en Insomnia

1. Crea una nueva request en Insomnia.
2. Ponle un nombre, por ejemplo: Listar productos.
3. Selecciona el método GET.
4. Escribe la URL: http://localhost:4000/api/productos.
5. Haz clic en Send.
6. Deberías ver status 200 y un arreglo JSON con productos.

### 5) Probar POST /api/productos en Insomnia

1. Crea otra request nueva y nómbrala: Crear producto.
2. Selecciona el método POST.
3. URL: http://localhost:4000/api/productos.
4. Ve a Body y elige JSON.
5. Envía este contenido:

{
   "nombre": "Auriculares",
   "precio": 39.99,
   "categoria": "Audio"
}

6. Haz clic en Send.
7. Deberías ver status 201 y un objeto con el producto creado.

### 6) Verificar que sí se agregó

1. Vuelve a la request GET /api/productos.
2. Presiona Send otra vez.
3. Comprueba que el nuevo producto aparece en la lista.

### 7) Error común para practicar validación

Si envías un POST sin nombre, precio o categoria, el backend responde con status 400 y este mensaje:

{
   "error": "Debes enviar nombre, precio y categoria."
}

Esto es útil para entender cómo una API valida datos de entrada.
