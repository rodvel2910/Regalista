# 🎁 Regalista

Plataforma web gratuita y **sin registro** para crear, gestionar y compartir listas de regalos con control de privacidad y reservas en tiempo real.

🌐 **Demo en vivo:** [regalista.pages.dev](https://regalista.pages.dev) *(próximamente)*

![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-06B6D4?logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-JS_2.x-3ECF8E?logo=supabase&logoColor=white)
![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-Hosting-F38020?logo=cloudflarepages&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-blue.svg)

---

## ✨ Características principales

- **Sin cuentas ni contraseñas:** Crea una lista de regalos en segundos sin formularios de registro ni correos obligatorios.
- **Control de privacidad:**
  - **Listas privadas** protegidas mediante un código de acceso único para invitados.
  - **Modo de reservas secretas:** Oculta quién reservó cada regalo para mantener el factor sorpresa y evitar regalos duplicados.
- **Clave secreta de administrador:** Al publicar una lista se genera o configura una clave única para administrar los artículos, editar ajustes o liberar reservas en cualquier momento.
- **Compartir al instante:** Enlace directo, botón de compartir por WhatsApp y código QR para invitados.
- **Ocasiones personalizables:** Cumpleaños, bodas, baby showers, amigo secreto, fiestas navideñas, inauguración de casa o eventos personalizados.
- **Panel de administración:** Resumen visual con métricas (total de regalos, reservados y disponibles) y gestión completa de artículos (prioridad, precio, enlace a tienda y estado).

---

## 🛠️ Tecnologías utilizadas

- **Frontend:** [Vite](https://vite.dev/) + Vanilla JavaScript (ES Modules)
- **Estilos:** [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`)
- **Backend / Base de datos:** [Supabase](https://supabase.com/) (PostgreSQL + RPC + RLS + `pgcrypto`)
- **Hosting & CI/CD:** [Cloudflare Pages](https://pages.cloudflare.com/) (despliegue automático desde GitHub con soporte SPA vía `_redirects`)
- **Diseño y prototipado UI:** Google Stitch (tipografía *Plus Jakarta Sans* e iconos *Material Symbols Outlined*)

---

## 🔐 Arquitectura y seguridad

Al ser una plataforma pública sin autenticación tradicional de usuarios, el acceso y la privacidad de los datos están protegidos a nivel de base de datos en PostgreSQL:

- **Cero acceso directo a tablas (RLS):** Las tablas `lists` y `gifts` tienen **Row Level Security (RLS)** habilitado sin políticas públicas (`SELECT`, `INSERT`, `UPDATE`, `DELETE`), impidiendo consultas o modificaciones directas desde el cliente con la `anon_key`.
- **Funciones RPC (`SECURITY DEFINER`):** Toda comunicación desde el frontend se canaliza mediante funciones almacenadas en PostgreSQL (`supabase.rpc(...)`) que validan permisos internamente y filtran los campos expuestos según el rol (invitado vs. administrador).
- **Encriptación con `pgcrypto`:** Tanto la contraseña de administrador como el código de acceso para listas privadas se almacenan encriptados (`crypt` + `gen_salt('bf')`) y nunca viajan hacia el navegador.
- **Privacidad de compradores:** Las consultas para invitados omiten por completo las columnas `buyer_name`, `buyer_message` y `reserved_at`, revelándolas únicamente al validar la clave de administrador.

---

## 🖼️ Pantallas y prototipos UI (`stitch/`)

El repositorio incluye los prototipos visuales y maquetas HTML de las pantallas principales diseñadas en Google Stitch, junto con el espacio reservado para las capturas de la aplicación funcional:

| # | Pantalla | Descripción | Prototipo Stitch | App en producción |
|---|----------|-------------|------------------|-------------------|
| 1 | **Crear lista** | Formulario de configuración de lista (título, ocasión, fecha, moneda, nota de bienvenida, privacidad) y constructor de regalos. | [HTML](./stitch/01-create-wishlist/code.html) · [Vista](./stitch/01-create-wishlist/screen.png) | *Pendiente* |
| 2 | **Inicio (Quick Start)** | Landing principal con demostración interactiva, acceso por clave secreta y creación rápida. | [HTML](./stitch/02-home-quick-start/code.html) · [Vista](./stitch/02-home-quick-start/screen.png) | *Pendiente* |
| 3 | **Lista compartida** | Vista para invitados con gate de privacidad, estado de disponibilidad, reserva anónima, código QR y acceso de administrador. | [HTML](./stitch/03-shared-wishlist-sofia/code.html) · [Vista](./stitch/03-shared-wishlist-sofia/screen.png) | *Pendiente* |
| 4 | **Confirmación de lista** | Modal posterior a la creación con enlace compartible, botón de WhatsApp y código de acceso privado. | [HTML](./stitch/04-confirmacion-lista-creada/code.html) · [Vista](./stitch/04-confirmacion-lista-creada/screen.png) | *Pendiente* |
| 5 | **Panel de administrador** | Dashboard protegido por clave secreta con estadísticas y CRUD completo de regalos y reservas. | [HTML](./stitch/05-panel-administrador/code.html) · [Vista](./stitch/05-panel-administrador/screen.jpg) | *Pendiente* |

---

## 📁 Estructura del proyecto

```text
Regalista/
├── public/                 # Recursos estáticos (favicon, iconos SVG, _redirects para SPA)
├── src/                    # Código fuente de la aplicación (Vite + Vanilla JS)
│   ├── api/                # Cliente de Supabase y llamadas a funciones RPC
│   ├── assets/             # Imágenes y recursos locales
│   ├── components/         # Componentes modulares de UI (tarjetas de regalo, modales)
│   ├── pages/              # Vistas principales (landing/creación, vista lista/admin)
│   ├── utils/              # Funciones auxiliares (formateo, compartir, helpers)
│   ├── main.js             # Punto de entrada y enrutamiento ligero
│   └── style.css           # Estilos globales y directivas de Tailwind CSS
├── stitch/                 # Prototipos UI y capturas de referencia
│   ├── 01-create-wishlist/
│   ├── 02-home-quick-start/
│   ├── 03-shared-wishlist-sofia/
│   ├── 04-confirmacion-lista-creada/
│   └── 05-panel-administrador/
├── supabase/               # Esquema SQL, políticas RLS y funciones RPC
├── .env.example            # Plantilla de variables de entorno requeridas
├── index.html              # Documento HTML base
├── package.json            # Dependencias y scripts del proyecto
├── LICENSE                 # Licencia MIT
└── README.md               # Documentación del proyecto
```

---

## 🚀 Instalación y puesta en marcha

### Requisitos previos

- [Node.js](https://nodejs.org/) (v18 o superior recomendado)
- `npm`
- Una cuenta y proyecto gratuito en [Supabase](https://supabase.com/)

### 1. Clonar el repositorio

```bash
git clone https://github.com/rodvel2910/Regalista.git
cd Regalista
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar la base de datos en Supabase

1. Crea un nuevo proyecto en [Supabase](https://supabase.com/).
2. Abre el **SQL Editor** en el panel de tu proyecto.
3. Ejecuta el script SQL ubicado en `supabase/schema.sql` para crear las tablas (`lists` y `gifts`), habilitar la extensión `pgcrypto`, activar **RLS** y registrar las funciones **RPC** de seguridad.

### 4. Configurar variables de entorno

Copia la plantilla `.env.example` a un nuevo archivo `.env` en la raíz del proyecto y completa las credenciales públicas de tu proyecto (ubicadas en *Project Settings > API* en Supabase):

```bash
cp .env.example .env
```

```env
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu_clave_anonima_de_supabase
```

### 5. Iniciar el servidor de desarrollo

```bash
npm run dev
```

La aplicación estará disponible en la URL local que muestre Vite (por defecto `http://localhost:5173`).

---

## 📜 Scripts disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Inicia el servidor de desarrollo con recarga en caliente (HMR). |
| `npm run build` | Genera el bundle estático optimizado para producción en la carpeta `dist/`. |
| `npm run preview` | Sirve localmente el build de producción para verificación previa al despliegue. |

---

## 🗺️ Estado actual y hoja de ruta

El proyecto se encuentra en fase inicial de desarrollo:

- [x] Definición de arquitectura y stack base (Vite + Vanilla JS + Tailwind CSS v4 + Supabase).
- [x] Diseño y prototipado de las 5 pantallas principales en `stitch/`.
- [x] Configuración del esquema de base de datos, políticas RLS y funciones RPC en Supabase.
- [ ] Creación de `.env.example` y respaldo del script SQL en `supabase/schema.sql`.
- [ ] Implementación de las vistas y flujo completo de creación, reserva y administración.
- [ ] Despliegue en producción en Cloudflare Pages (`public/_redirects`) y actualización de capturas finales.

---

## 📄 Licencia

Este proyecto está bajo la licencia **MIT**. Consulta el archivo [LICENSE](./LICENSE) para más detalles.

Copyright © 2026 Diego Rodríguez Veloza.