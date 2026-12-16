# MarketLens

MarketLens es una aplicación de catálogo desarrollada para la práctica EndTerm de M06 del CFGS de Desarrollo de Aplicaciones Web. Está dirigida a personas que quieren consultar productos y practicar la gestión básica de un catálogo con una cuenta de demostración.

El catálogo permite buscar por nombre, filtrar por categoría y por rango de precios y consultar la ficha de cada producto. Al iniciar sesión se puede editar un producto desde su ficha y eliminarlo desde la ficha o desde el catálogo.

El proyecto está desarrollado con Next.js App Router, React, TypeScript y CSS. Los datos y las credenciales de demostración proceden de la API pública de [DummyJSON](https://dummyjson.com/docs).

## Ejecutar en local

### Requisitos

- Git.
- Node.js `20.9.0` o superior. La versión instalada en el entorno de desarrollo del proyecto es `24.21.0`.
- pnpm `12.8.1`, la versión indicada en `package.json`.
- Conexión a Internet para instalar las dependencias y consultar DummyJSON.

### Instalación

Desde un terminal, clona el repositorio, entra en la carpeta e instala las dependencias.

```bash
git clone https://github.com/PabloNicolasGarcia/Endterm-M06-MarketLens.git
cd Endterm-M06-MarketLens
pnpm install
```

### Configuración del entorno

Copia `.env.example` a `.env.local` en la raíz del proyecto.

#### PowerShell

```powershell
Copy-Item .env.example .env.local
```

#### macOS, Linux o Git Bash

```bash
cp .env.example .env.local
```

El archivo incluye la URL base de la API.

```dotenv
NEXT_PUBLIC_DUMMYJSON_API_URL=https://dummyjson.com
```

`app/api-config.ts` centraliza esta configuración para las peticiones del servidor y del navegador. La variable contiene una URL pública. `.env.local` está excluido de Git y `.env.example` sirve de plantilla para reproducir la configuración.

### Arranque

```bash
pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000) para ver el catálogo. En [http://localhost:3000/login](http://localhost:3000/login) puedes iniciar sesión con las credenciales públicas de prueba de DummyJSON.

| Campo | Valor |
| --- | --- |
| Usuario | `emilys` |
| Contraseña | `emilyspass` |

### Comprobaciones

Ejecuta `pnpm lint` para comprobar el código con ESLint. Para probar ISR en modo producción, detén el servidor de desarrollo y ejecuta estos comandos desde la raíz del proyecto.

```bash
pnpm build
pnpm start
```

## Arquitectura

| Parte | Implementación |
| --- | --- |
| **Catálogo e ISR** | [`app/page.tsx`](app/page.tsx) es un Server Component. Solicita los primeros 30 productos mediante `GET /products?limit=30`, obtiene las categorías de la API y pasa los datos iniciales al componente cliente. La ruta `/` configura ISR con `revalidate = 60`. |
| **Catálogo interactivo** | [`ProductsListClient.tsx`](app/ProductsListClient.tsx) usa `useState` para la lista, la búsqueda, los filtros y los estados de carga y error. `useEffect` vuelve a consultar la API al cambiar los criterios o al actualizarse el catálogo. `useMemo` calcula la lista visible según la búsqueda, la categoría y el precio. |
| **Inicio y cierre de sesión** | [`app/login/page.tsx`](app/login/page.tsx) envía las credenciales a `POST /auth/login`. [`AuthContext.tsx`](app/AuthContext.tsx) usa `useReducer` para gestionar `LOGIN_SUCCESS` y `LOGOUT`. Los componentes consumidores usan `useContext`. [`LogoutButton.tsx`](app/LogoutButton.tsx) limpia la sesión mediante el reducer y redirige a `/login`. |
| **Detalle del producto** | [`app/products/[id]/page.tsx`](app/products/%5Bid%5D/page.tsx) valida el ID solicitado y obtiene la ficha mediante `GET /products/:id` desde el servidor. [`ProductDetailClient.tsx`](app/products/%5Bid%5D/ProductDetailClient.tsx) muestra el nombre, la categoría, el precio, la valoración, el stock, la descripción y la imagen. |
| **Edición y eliminación** | [`ProductActions.tsx`](app/products/%5Bid%5D/ProductActions.tsx) envía `PUT /products/:id` y [`DeleteProductButton.tsx`](app/DeleteProductButton.tsx) envía `DELETE /products/:id`. Ambos consultan la sesión mediante `useContext` y muestran los controles solo a usuarios autenticados. El botón de borrado se reutiliza en el catálogo y en la ficha. |
| **Cambios locales** | [`ProductEditsContext.tsx`](app/ProductEditsContext.tsx) comparte las ediciones y eliminaciones entre el catálogo y la ficha. DummyJSON simula ambas operaciones y los cambios se conservan en la memoria de la app durante la navegación. |
| **Presentación** | [`app/globals.css`](app/globals.css) reúne los estilos del catálogo, el formulario de inicio de sesión y la ficha, con una distribución adaptable al ancho de pantalla. |

## Vídeo de demostración

**Pendiente de añadir el enlace al vídeo de 5–10 minutos.**

## Uso de IA

Durante el desarrollo utilicé ChatGPT para aclarar el uso de los hooks y revisar dudas del código, además de aclarar dudas que me iban surgiendo durante el desarrollo del proyecto. También en ocasiones que no era capaz de resolver errores que me daba el código lo utilicé para que me ayude a resolverlos y exigiendo que me explicara el porque del fallo y el porque de la solución, para de esta manera entender la situación y en futuras ocasiones estar preparado. También lo utilicé para generar una base de estilos CSS y para darle formato a este README.

Le pase unas plantillas de dieño que cree anteriormente con Figma. Adapté la propuesta visual a la estructura que ya tenía el proyecto y apliqué los estilos en `app/globals.css`. Revisé el resultado en el navegador y gestioné los cambios de Git desde mi entorno de desarrollo.
