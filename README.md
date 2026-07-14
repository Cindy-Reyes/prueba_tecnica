# Sistema de Administracion de Estacionamiento

Aplicacion web para que un empleado registre entradas y salidas de vehiculos
en un estacionamiento, calcule el cobro segun el tipo de vehiculo y genere
reportes filtrables exportables a Excel y PDF.

## Stack

- **Backend:** Node.js + Express (patron MVC)
- **Vistas:** EJS (server-side rendering)
- **Base de datos:** PostgreSQL (SQL puro con la libreria `pg`, sin ORM)
- **Exportacion de reportes:** ExcelJS (.xlsx) y PDFKit (.pdf)

## Estructura del proyecto (MVC)

```
database/
  schema.sql        -> definicion de tablas
  seed.sql          -> datos iniciales (tipos de vehiculo)
  setup.js          -> script que aplica schema.sql + seed.sql
src/
  config/db.js      -> conexion a PostgreSQL
  models/           -> acceso a datos (VehicleType, ParkingRecord)
  controllers/       -> logica de negocio (Model <-> View)
  routes/            -> definicion de endpoints Express
  views/              -> vistas EJS (parking, vehicleTypes, reports)
  app.js              -> punto de entrada de la aplicacion
public/
  css/style.css       -> estilos
```

## Reglas de negocio

| Tipo de vehiculo | Tarifa                  |
|------------------|--------------------------|
| Oficial          | $0.00 (no paga, solo se registra) |
| Residente        | $1.00 MXN por minuto     |
| No Residente     | $3.00 MXN por minuto     |

El cobro se calcula como `minutos_estacionado * tarifa_por_minuto` al momento
de registrar la salida.

### Extensibilidad

Los tipos de vehiculo y su tarifa viven en la tabla `vehicle_types`
(columnas `name`, `rate_per_minute`). Para agregar un nuevo tipo (por
ejemplo "VIP" o "Discapacidad") **no se requiere tocar codigo**: basta con
darlo de alta desde la seccion *Tipos de Vehiculo* de la app (o insertando
una fila en la tabla). La logica de cobro es generica y funciona para
cualquier tarifa, incluyendo $0.00 para tipos exentos de pago.

## Requisitos previos

- [Node.js](https://nodejs.org/) 18 o superior
- [PostgreSQL](https://www.postgresql.org/) 13 o superior corriendo localmente
  (o accesible por red)

## Instalacion y ejecucion

1. **Clonar el repositorio e instalar dependencias**

   ```bash
   npm install
   ```

2. **Crear la base de datos** (una sola vez). Con `psql` o cualquier cliente
   de PostgreSQL:

   ```sql
   CREATE DATABASE parking_db;
   ```

3. **Configurar variables de entorno**

   Copia `.env.example` a `.env` y ajusta los valores segun tu instalacion
   de PostgreSQL:

   ```bash
   cp .env.example .env
   ```

   ```
   PGHOST=localhost
   PGPORT=5432
   PGUSER=postgres
   PGPASSWORD=postgres
   PGDATABASE=parking_db
   PORT=3000
   ```

4. **Crear las tablas y cargar los tipos de vehiculo iniciales**

   ```bash
   npm run db:setup
   ```

   Esto ejecuta `database/schema.sql` (crea las tablas) y `database/seed.sql`
   (inserta Oficial, Residente y No Residente).

5. **Iniciar la aplicacion**

   ```bash
   npm start
   ```

   O en modo desarrollo con recarga automatica:

   ```bash
   npm run dev
   ```

6. Abrir [http://localhost:3000](http://localhost:3000) en el navegador.

## Uso

- **Entradas / Salidas** (`/`): registrar la entrada de un vehiculo (placa +
  tipo) y ver los vehiculos actualmente estacionados con el tiempo
  transcurrido. Un boton "Registrar Salida" cierra el registro y calcula el
  cobro.
- **Tipos de Vehiculo** (`/tipos-vehiculo`): alta, edicion y eliminacion de
  tipos de vehiculo y su tarifa por minuto.
- **Reportes** (`/reportes`): filtra entradas/salidas por fecha y rango de
  horas (Desde / Hasta), y permite descargar el resultado en Excel o PDF.

## Notas tecnicas

- Los montos se calculan en el servidor al momento de la salida, redondeando
  al minuto completo (`Math.ceil`) para evitar cobrar de menos por segundos.
- El reporte filtra por `entry_time` dentro del rango fecha/hora indicado.
- Los registros sin salida aun se muestran en el reporte como "En curso".
