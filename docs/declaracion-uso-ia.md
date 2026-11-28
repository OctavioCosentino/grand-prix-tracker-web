# Declaración de Uso de Inteligencia Artificial Generativa

## 1. Propósito de esta Declaración

En cumplimiento con los principios de integridad académica, transparencia técnica y buenas prácticas de ingeniería de software, el equipo de desarrollo de **Grand Prix Tracker** documenta de manera explícita el alcance, la metodología y los límites bajo los cuales se emplearon herramientas de **Inteligencia Artificial Generativa (IA)** durante el ciclo de vida del proyecto.

La Inteligencia Artificial fue utilizada estrictamente como **asistente de desarrollo, copiloto de programación y herramienta de consulta técnica**, permaneciendo la totalidad de las decisiones arquitectónicas, el diseño de dominio, la lógica de negocio y la validación final bajo la autoría, criterio y responsabilidad exclusiva de los integrantes del equipo.

---

## 2. Herramientas Utilizadas

Durante el desarrollo del frontend (`grand-prix-tracker-web`) se emplearon asistentes basados en Grandes Modelos de Lenguaje (LLMs) integrados al entorno de desarrollo (IDE):

- **Modelos de asistencia en código y arquitectura:** Gemini / Antigravity AI Coding Assistant y GitHub Copilot.
- **Propósito principal:** Aceleración de tareas repetitivas de maquetación, refactorización de componentes React/Next.js, diagnóstico de errores de estilo/tipado y estructuración de documentación técnica.

---

## 3. Áreas y Casos de Uso Específicos

El uso de herramientas de IA se concentró en las siguientes tareas concretas del repositorio:

### 3.1. Maquetación UI/UX, Sistema de Temas y Adaptación Responsiva

- **Adaptación Mobile-First y Responsive Design:** Asistencia en el ajuste de grillas, contenedores, márgenes y prevención de desbordamientos horizontales (`overflow-x: clip`) para dispositivos móviles en vistas críticas como el Calendario (`/calendar`), Perfil (`/profile`), Autenticación (`/login`, `/register`) y el Wizard de Reserva (`/booking/[id]`).
- **Sistema Dual de Temas (Modo Oscuro / Modo Claro):** Colaboración en la definición de reglas CSS en `app/globals.css` para mapear la paleta nocturna de fibra de carbono (`#0B0B10`, `#0E0E13`) hacia la estética diurna de telemetría técnica (`#F4F5F8`, `#ECEEF2`), garantizando relaciones de contraste legibles.
- **Componentes Visuales Temáticos:** Apoyo en la construcción y pulido visual de elementos interactivos inspirados en Fórmula 1, tales como la estantería de compuestos Pirelli (`components/TireShelfPicker.tsx`), el banner de errores de autenticación (`components/AuthErrorMessage.tsx`) y el panel de precalentamiento de servidores (`app/(public)/calentando-motores/page.tsx`).

### 3.2. Refactorización de Código y Patrones de Diseño

- **Estandarización de Patrones:** Asistencia para estructurar y mantener limpios los patrones definidos por el equipo:
  - **State Machine con Reducer (`utils/booking.ts`):** Tipado estricto en TypeScript de las acciones y transiciones inmutables de `bookingReducer` para el flujo de checkout de 5 pasos.
  - **Adapter / DTO Mapper (`buildCheckoutRequest`):** Transformación del estado local del carrito a los contratos JSON requeridos por la API REST.
  - **Observer / Pub-Sub y Optimistic UI (`hooks/useNotifications.ts` y `components/NotificationBell.tsx`):** Sincronización en tiempo real entre eventos del navegador (`gpt_notification_added`), almacenamiento local (`localStorage`) y mutaciones optimistas en la caché de TanStack Query.

### 3.3. Depuración (Debugging) y Resolución de Casos Borde

- **Diagnóstico de Errores:** Identificación de conflictos de especificidad CSS en prefijos responsivos de Tailwind CSS, manejo de estados de carga asíncronos y resolución de advertencias del compilador de TypeScript y Next.js 16 (App Router).
- **Manejo de Errores HTTP:** Refinamiento de la experiencia de usuario ante respuestas `HTTP 409 (Conflict)` por agotamiento de stock en tiempo real y errores `500` mediante el modal `BookingErrorModal`.

### 3.4. Documentación Técnica y Manual de Usuario

- **Estructuración Documental:** Asistencia en la redacción, formato Markdown y diagramación ASCII para la documentación de arquitectura (`README.md`), la guía del flujo de autenticación con Supabase (`docs/auth.md`) y el Manual de Usuario paso a paso del sistema.

---

## 4. Responsabilidades Exclusivas del Equipo Humano

Se deja constancia de que los siguientes pilares del proyecto fueron concebidos, diseñados, implementados y verificados directamente por los miembros del equipo:

1. **Definición de Requerimientos y Modelo de Dominio:** Conceptualización del producto, reglas de negocio para paquetes de Grandes Premios (combinación flexible de hoteles, traslados, entradas y vuelos) y validación de fechas de eventos.
2. **Arquitectura General del Sistema:** Diseño e integración entre el Frontend en Next.js, la API Principal en FastAPI, el Microservicio de Ticketing, el servicio Legacy SOAP y el proveedor de identidad Supabase Auth (validación de JWT ES256 y protección de rutas mediante `proxy.ts`).
3. **Diseño de la Experiencia de Usuario e Identidad Visual:** Dirección estética de la plataforma ("Telemetría de Paddock"), selección de activos gráficos, fotografías, audios de confirmación y flujos de navegación.
4. **Integración y Pruebas de Extremo a Extremo (E2E):** Pruebas funcionales de reserva, descuento de stock en base de datos, persistencia de métodos de pago y despliegue en entornos productivos (Vercel y Render).

---

## 5. Metodología de Validación y Control de Calidad

Ningún fragmento de código o texto sugerido por herramientas de IA fue incorporado al repositorio de forma automática o sin supervisión. Todo aporte asistido atravesó el siguiente protocolo de verificación:

1. **Revisión Comprensiva del Código:** Cada integrante comprendió, adaptó y validó la lógica de cualquier sugerencia antes de integrarla, asegurando que cumpliera con las convenciones del proyecto.
2. **Verificación Estática y Compilación:** Ejecución obligatoria del chequeo de tipos de TypeScript (`tsc`) y compilación de producción (`pnpm run build` en Next.js 16 Turbopack) sin errores ni vulnerabilidades.
3. **Pruebas Manuales Multiplataforma:** Verificación visual y funcional de cada cambio tanto en navegadores de escritorio como en vistas de dispositivos móviles, evaluando ambos temas visuales (claro y oscuro).
4. **Control de Versiones (`Git`):** Revisión de diferencias (`git diff`) y trazabilidad mediante commits atómicos en las ramas `dev` y `main`.

---

## 6. Declaración Final de Autoría

Los abajo firmantes declaramos que comprendemos en su totalidad el funcionamiento, la arquitectura y el código fuente entregado en este repositorio, asumiendo plena responsabilidad académica y técnica sobre la obra presentada y estando en condiciones de defender y explicar cada una de sus decisiones de diseño ante el cuerpo docente.
