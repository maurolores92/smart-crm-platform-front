# Smart CRM

Panel de un CRM para seguir oportunidades de venta, desde el primer contacto hasta el cierre.

**[Ver la demo](https://smart-crm-platform-front.vercel.app)**: el botón **Probar la demo** abre el panel completo en el navegador, sin backend ni registro, con datos inventados.

La API está en [smart-crm-platform-back](https://github.com/maurolores92/smart-crm-platform-back) (NestJS y PostgreSQL).

![Pipeline con las oportunidades agrupadas por etapa](docs/pipeline.png)

<sub>Capturas con datos inventados.</sub>

## Qué incluye

- **Pipeline:** cada oportunidad es una tarjeta que se arrastra entre cinco etapas: nuevo, contactado, propuesta, negociación y cerrado.
- **Leads:** listado con búsqueda, filtros por estado y prioridad, y una persona responsable.
- **Actividad:** notas, llamadas, reuniones y correos registrados en la ficha de cada lead.
- **Tareas:** pendientes con prioridad, vencimiento y lead asociado.
- **Panel:** leads por etapa y por mes, prioridades altas, próximos vencimientos y última actividad.
- **Usuarios y roles:** cada administrador gestiona a las personas y los roles que crea.

![Listado de leads con filtros](docs/leads.png)

![Panel con el resumen de leads y tareas](docs/panel.png)

## Estado

En desarrollo. Todas las vistas trabajan con la API. Quien inicia sesión ve todos los leads y tareas; los roles propios sirven para organizar usuarios y todavía no limitan qué puede hacer cada uno.

## Tecnologías

Next.js 16 · React 19 · TypeScript · Material UI 9 · TanStack Query · React Hook Form · Zod · dnd-kit

La interfaz parte de la plantilla comercial [Vuexy](https://themeforest.net/item/vuexy-vuejs-html-laravel-admin-dashboard-template/23328599). La uso con una licencia comprada; la plantilla no es de mi autoría y conserva su propia licencia.

## Ponerlo en marcha

Necesitas Node.js 24 y la [API](https://github.com/maurolores92/smart-crm-platform-back) funcionando en el puerto 5002.

```bash
git clone https://github.com/maurolores92/smart-crm-platform-front.git
cd smart-crm-platform-front
npm ci
npm run dev
```

El panel queda en `http://localhost:3000`. Si la API está en otra dirección, copia `.env.example` como `.env.local` y cambia `NEXT_PUBLIC_API_URL`. Next.js incluye ese valor al compilar, así que en producción hay que definirlo antes de `npm run build`. Si queda vacío, la aplicación compilada ofrece solo la demo.

También se puede usar Docker:

```bash
NEXT_PUBLIC_API_URL=https://tu-api.com/api docker compose up --build
```

## Pruebas

```bash
npm test
npm run lint
npm run typecheck
```

GitHub Actions repite estos controles y la compilación en cada cambio.

## Dónde está cada cosa

```text
src/
├── pages/         Rutas
├── views/         Contenido de cada página: panel, leads, pipeline, tareas, usuarios y roles
├── components/    Piezas compartidas, como tablas, formularios y ventanas
├── demo/          API simulada en el navegador
├── services/      Llamadas a la API
├── queries/       Consultas que comparten varias vistas
├── lib/           Fechas, etiquetas, cálculos y validaciones
└── @core/         Menú, barra superior y tema de la plantilla
```

## Autor

Mauricio Lores · [codewithmauricio.tech](https://codewithmauricio.tech) · [LinkedIn](https://www.linkedin.com/in/mauriciolores/)
