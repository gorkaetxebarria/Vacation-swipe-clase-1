# ✈️ Vacation Swipe

¡Hola Lemoncoder 👋🏻🍋!

Aplicación estilo Tinder para elegir tu próximo destino de vacaciones. Desliza a la derecha si te gusta un destino 👍🏻, a la izquierda si no 👎🏻.

## 🚀 Primeros Pasos

Antes de empezar a desarrollar, debes conocer un poco la aplicación y cómo ejecutarla. Para ello tienes varias opciones:

### Opción 1: GitHub Codespaces (Recomendado)

Prueba el proyecto sin instalar nada en tu máquina:

Para ello lo primero que necesitas es crear un repositorio en GitHub y subir el contenido de este al mismo. Para ello necesitarás tener instalado Git en tu máquina local y Github CLI para que sea más sencillo.

Una vez los tengas, puedes ejecutar los siguientes comandos en tu terminal:

```bash
# Dentro del directorio de este proyecto
git init
git add .
git commit -m "Initial commit"
gh repo create --private
```

Con esto tendrás tu repositorio creado y el código subido. Ahora solo tienes que abrirlo en Codespaces:

[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/0GiS0/vacation-swipe-clase-1)

> ℹ️ **Información sobre Codespaces**: GitHub ofrece **120 horas/mes gratuitas** de Codespaces en cuentas personales (con núcleo de 2 CPUs). Más información [aquí](https://docs.github.com/en/billing/concepts/product-billing/github-codespaces#free-and-billed-use-by-personal-accounts).

### Opción 2: En tu Máquina Local

#### Requisitos Previos

Antes de empezar, necesitas tener instalado en tu máquina:

- **Node.js v24+** - [Descargar](https://nodejs.org/)
- **.NET SDK 10** — [Descargar](https://dotnet.microsoft.com/download)
- **Git** — [Descargar](https://git-scm.com/)
- **SQL Server** (opcional, solo si usas `Database:Provider = SqlServer`. Sino SQLite) — [Descargar](https://www.microsoft.com/en-us/sql-server/sql-server-downloads)

#### Pasos de Instalación

1. **Clona el repositorio:**

   ```bash
   git clone https://github.com/0GiS0/vacation-swipe-clase-1.git
   cd vacation-swipe-clase-1
   ```

2. **Instala las dependencias del frontend:**

   ```bash
   cd frontend
   npm install
   ```

3. **Regresa a la raíz del proyecto:**
   ```bash
   cd ..
   ```

## Configuración de Base de Datos

El backend permite elegir proveedor por configuración usando `Database:Provider`.

Valores soportados:

- `SqlServer` (compatibilidad con Dev Container o instancia local)
- `Sqlite` (archivo local, recomendado para empezar rápido)
- `InMemory` (sin archivo, ideal para demos y pruebas rápidas)

Configuración en `backend/VacationSwipe.Api/appsettings*.json`:

```json
"Database": {
  "Provider": "Sqlite"
}
```

Notas rápidas:

- `Sqlite` persiste datos en un archivo `.db`.
- `InMemory` no persiste datos al reiniciar la API.
- `SqlServer` requiere un servidor SQL disponible.

## 🏗️ Estructura del Proyecto

- **frontend/** — React + TypeScript + Vite + Framer Motion
- **backend/** — .NET 9 Web API + Entity Framework Core (SqlServer, Sqlite, InMemory)

## 💻 Desarrollo Local

### Opción A: Ejecutar cada servicio por separado

**Backend:**

Por defecto en `Development` se usa `Sqlite` para facilitar el arranque local.

```bash
cd backend/VacationSwipe.Api
dotnet run
```

El backend estará disponible en: `http://localhost:5500`

Si quieres usar otra opción:

1. Abre `backend/VacationSwipe.Api/appsettings.Development.json`
2. Cambia `Database:Provider` a `InMemory` o `SqlServer`
3. Ejecuta de nuevo `dotnet run`

**Frontend (en otra terminal):**

```bash
cd frontend
npm run dev
```

El frontend estará disponible en: `http://localhost:5173`

### Opción B: Ejecutar todo junto (recomendado)

Si estás usando Visual Studio Code, como parte del proyecto está configurado el archivo .vscode/launch.json para ejecutar ambos servicios simplemente haciendo clic en Run and Debug y seleccionando "Full Stack".

![Run and Debug - Full Stack en VS Code](docs/images/launch.json%20-%20Full%20stack.png)

Esto iniciará tanto el backend como el frontend al mismo tiempo y abrirá en el navegador integrado de VS Code la aplicación.

#### Extensiones de VS Code necesarias

Para poder usar la configuración de depuración (`coreclr`) necesitas tener instaladas las siguientes extensiones. VS Code las sugerirá automáticamente al abrir el proyecto gracias al archivo `.vscode/extensions.json`:

| Extensión         | ID                                     | Descripción                   |
| ----------------- | -------------------------------------- | ----------------------------- |
| C# Dev Kit        | `ms-dotnettools.csdevkit`              | Depurador `coreclr` para .NET |
| C#                | `ms-dotnettools.csharp`                | Soporte de lenguaje C#        |
| .NET Install Tool | `ms-dotnettools.vscode-dotnet-runtime` | Gestión del runtime de .NET   |

También puedes instalarlas directamente desde la pestaña **Extensions** de VS Code buscando "C# Dev Kit".

### Tests

```bash
cd frontend
npm test
```
