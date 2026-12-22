# Smart CRM

Panel de un CRM para seguir oportunidades de venta, desde el primer contacto hasta el cierre.

La API está en [smart-crm-platform-back](https://github.com/maurolores92/smart-crm-platform-back) (NestJS y PostgreSQL).

![Pipeline con las oportunidades agrupadas por etapa](docs/pipeline.png)

<sub>Capturas con datos inventados.</sub>

## Qué incluye

- **Pipeline:** cada oportunidad es una tarjeta que se arrastra entre cinco etapas: nuevo, contactado, propuesta, negociación y cerrado.
- **Leads:** listado con búsqueda, filtros por estado y prioridad, y una persona responsable.
- **Actividad:** notas, llamadas, reuniones y correos registrados en la ficha de cada lead.
- **Tareas:** pendientes con prioridad, vencimiento y lead asociado.
- **Usuarios y roles:** alta de usuarios y creación de roles.

![Listado de leads con filtros](docs/leads.png)

## Estado

En desarrollo. El dashboard todavía muestra datos de ejemplo; el pipeline, los leads y las tareas trabajan con la API.

## Tecnologías

Next.js 13 · React 18 · TypeScript · Material UI · dnd-kit · ApexCharts

La interfaz parte de la plantilla comercial [Vuexy](https://themeforest.net/item/vuexy-vuejs-html-laravel-admin-dashboard-template/23328599). La uso con una licencia comprada; la plantilla no es de mi autoría y conserva su propia licencia.

## Ponerlo en marcha

Necesitas Node.js 20 (con las versiones más nuevas no arranca) y la [API](https://github.com/maurolores92/smart-crm-platform-back) funcionando en el puerto 5002.

```bash
git clone https://github.com/maurolores92/smart-crm-platform-front.git
cd smart-crm-platform-front
npm ci
npm run dev
```

El panel queda en `http://localhost:3000`. La dirección de la API se cambia en [`src/services/api.service.ts`](src/services/api.service.ts).

## Dónde está cada cosa

```text
src/
├── pages/            Rutas
├── views/
│   ├── pipeline/     Tablero y tarjetas
│   ├── leads/        Listado, ficha y actividad
│   ├── tasks/        Tareas
│   ├── settings/     Usuarios y roles
│   └── dashboards/   Resumen
├── services/         Llamadas a la API
└── @core/            Componentes de la plantilla
```

## Autor

Mauricio Lores · [codewithmauricio.tech](https://codewithmauricio.tech) · [LinkedIn](https://www.linkedin.com/in/mauriciolores/)
