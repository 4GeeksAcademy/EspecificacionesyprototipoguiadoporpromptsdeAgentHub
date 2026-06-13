const sectionLabels = {
  dashboard: "Dashboard",
  usuarios: "Gestion de usuarios",
  agentes: "Gestion de agentes",
  skills: "Skills",
  contratos: "Contrataciones de agentes",
  errores: "Log de errores",
};

const users = [
  { id: "u1", nombre: "Maria Diaz", email: "maria@acme.io", plan: "Enterprise", estado: "activo", pais: "ES", ultimaActividad: "2026-06-11 10:42" },
  { id: "u2", nombre: "Carlos Vega", email: "carlos@nova.ai", plan: "Growth", estado: "pendiente", pais: "MX", ultimaActividad: "2026-06-11 13:22" },
  { id: "u3", nombre: "Ana Rios", email: "ana@orion.dev", plan: "Starter", estado: "suspendido", pais: "CO", ultimaActividad: "2026-06-10 19:01" },
  { id: "u4", nombre: "Tomas Ruiz", email: "tomas@bright.co", plan: "Enterprise", estado: "activo", pais: "CL", ultimaActividad: "2026-06-12 08:11" },
  { id: "u5", nombre: "Irene Leon", email: "irene@delta.app", plan: "Growth", estado: "activo", pais: "AR", ultimaActividad: "2026-06-12 11:05" },
  { id: "u6", nombre: "Juan Pardo", email: "juan@planeta.tech", plan: "Starter", estado: "pendiente", pais: "PE", ultimaActividad: "2026-06-09 16:48" },
];

const agents = [
  {
    id: "a1",
    nombre: "FinOps Sentinel",
    propietario: "Maria Diaz",
    estado: "activo",
    skills: ["Forecast de caja", "Alertas de gasto", "Resumen ejecutivo"],
    prompt: "Eres un analista financiero. Prioriza desviaciones y sugiere acciones concretas con riesgo estimado.",
  },
  {
    id: "a2",
    nombre: "Support Orchestrator",
    propietario: "Carlos Vega",
    estado: "fallando",
    skills: ["Clasificacion de tickets", "Respuesta multicanal"],
    prompt: "Clasifica tickets por urgencia. Responde con tono calmado y propone el siguiente paso en menos de 90 palabras.",
  },
  {
    id: "a3",
    nombre: "Hiring Copilot",
    propietario: "Ana Rios",
    estado: "inactivo",
    skills: ["Screening CV", "Score de candidatos", "Resumen de entrevista"],
    prompt: "Evalua experiencia, habilidades y ajuste cultural. Evita sesgos y justifica cada puntaje.",
  },
  {
    id: "a4",
    nombre: "Legal Review Bot",
    propietario: "Tomas Ruiz",
    estado: "activo",
    skills: ["Lectura contractual", "Riesgo legal"],
    prompt: "Detecta clausulas ambiguas y riesgos altos. Responde con severidad y recomendacion accionable.",
  },
  {
    id: "a5",
    nombre: "Sales Navigator",
    propietario: "Irene Leon",
    estado: "activo",
    skills: ["Prospeccion", "Resumen de llamadas", "Seguimiento comercial"],
    prompt: "Propone siguiente mejor accion y correo de seguimiento alineado al contexto de cliente.",
  },
  {
    id: "a6",
    nombre: "Ops Guardian",
    propietario: "Juan Pardo",
    estado: "fallando",
    skills: ["Monitor de SLA", "Deteccion de anomalias", "Runbooks"],
    prompt: "Revisa logs de operacion y activa runbooks. Destaca causas raiz en orden de probabilidad.",
  },
];

const skills = [
  { id: "s1", nombre: "Clasificacion de tickets", descripcion: "Etiqueta incidencias por categoria y urgencia.", adopcion: 14, casosUso: "Mesa de ayuda y soporte interno.", limitaciones: "No clasifica bien mensajes ambiguos." },
  { id: "s2", nombre: "Forecast de caja", descripcion: "Proyecta flujo de caja semanal y mensual.", adopcion: 9, casosUso: "Planificacion de tesoreria.", limitaciones: "Depende de datos historicos estables." },
  { id: "s3", nombre: "Lectura contractual", descripcion: "Detecta clausulas criticas en contratos.", adopcion: 7, casosUso: "Revisiones pre-firma.", limitaciones: "No sustituye asesoria legal formal." },
  { id: "s4", nombre: "Resumen ejecutivo", descripcion: "Convierte reportes largos en puntos clave.", adopcion: 18, casosUso: "Direcciones y comites.", limitaciones: "Puede omitir detalles finos." },
  { id: "s5", nombre: "Deteccion de anomalias", descripcion: "Identifica patrones fuera de rango en operaciones.", adopcion: 11, casosUso: "Monitoreo de plataformas.", limitaciones: "Requiere calibracion por entorno." },
  { id: "s6", nombre: "Prospeccion", descripcion: "Sugiere leads con alto potencial de conversion.", adopcion: 13, casosUso: "Equipos de ventas B2B.", limitaciones: "Necesita actualizacion de fuentes." },
  { id: "s7", nombre: "Score de candidatos", descripcion: "Asigna puntaje de ajuste por vacante.", adopcion: 8, casosUso: "Filtrado inicial de talento.", limitaciones: "No evalua soft skills profundas." },
  { id: "s8", nombre: "Runbooks", descripcion: "Recomienda pasos de remediacion operativa.", adopcion: 10, casosUso: "Incidentes de infraestructura.", limitaciones: "Depende de runbooks actualizados." },
];

const contracts = [
  {
    id: "c1",
    cliente: "Acme Corp",
    agente: "FinOps Sentinel",
    skills: [
      { nombre: "Forecast de caja", precio: 750 },
      { nombre: "Resumen ejecutivo", precio: 320 },
    ],
    fechas: "2026-04-01 a 2026-09-30",
    estado: "activo",
  },
  {
    id: "c2",
    cliente: "Nova Logistics",
    agente: "Ops Guardian",
    skills: [
      { nombre: "Deteccion de anomalias", precio: 680 },
      { nombre: "Runbooks", precio: 410 },
      { nombre: "Alertas de gasto", precio: 190 },
    ],
    fechas: "2026-01-15 a 2026-06-15",
    estado: "pasado",
  },
  {
    id: "c3",
    cliente: "BrightCare",
    agente: "Support Orchestrator",
    skills: [
      { nombre: "Clasificacion de tickets", precio: 560 },
      { nombre: "Respuesta multicanal", precio: 460 },
    ],
    fechas: "2026-03-05 a 2026-08-31",
    estado: "activo",
  },
  {
    id: "c4",
    cliente: "Planeta Retail",
    agente: "Sales Navigator",
    skills: [
      { nombre: "Prospeccion", precio: 520 },
      { nombre: "Seguimiento comercial", precio: 370 },
      { nombre: "Resumen de llamadas", precio: 300 },
    ],
    fechas: "2025-11-01 a 2026-04-30",
    estado: "pasado",
  },
  {
    id: "c5",
    cliente: "Orion Labs",
    agente: "Hiring Copilot",
    skills: [
      { nombre: "Screening CV", precio: 430 },
      { nombre: "Score de candidatos", precio: 470 },
      { nombre: "Resumen de entrevista", precio: 290 },
    ],
    fechas: "2026-02-01 a 2026-10-01",
    estado: "activo",
  },
  {
    id: "c6",
    cliente: "Legalia Group",
    agente: "Legal Review Bot",
    skills: [
      { nombre: "Lectura contractual", precio: 820 },
      { nombre: "Riesgo legal", precio: 650 },
    ],
    fechas: "2026-01-01 a 2026-05-01",
    estado: "pasado",
  },
];

const errors = [
  {
    id: "e1",
    timestamp: "2026-06-12 09:17",
    agente: "Support Orchestrator",
    tipo: "timeout",
    descripcion: "Tiempo de respuesta superado al clasificar ticket.",
    severidad: "warning",
    resuelto: false,
    stack: "TimeoutError: classifyTicket\n  at pipeline/orchestrator.js:88\n  at async processQueue()",
  },
  {
    id: "e2",
    timestamp: "2026-06-12 09:49",
    agente: "Ops Guardian",
    tipo: "auth",
    descripcion: "Token expirado al consultar logs de infraestructura.",
    severidad: "critical",
    resuelto: false,
    stack: "AuthError: token expired\n  at sdk/client.js:104\n  at async fetchLogs()",
  },
  {
    id: "e3",
    timestamp: "2026-06-12 10:03",
    agente: "FinOps Sentinel",
    tipo: "warning",
    descripcion: "Desfase de zona horaria en reporte mensual.",
    severidad: "warning",
    resuelto: false,
    stack: "DateWarning: timezone mismatch\n  at reports/cashflow.js:57\n  at buildMonthlyReport()",
  },
  {
    id: "e4",
    timestamp: "2026-06-12 11:16",
    agente: "Hiring Copilot",
    tipo: "validation",
    descripcion: "Formato de CV no valido para parser interno.",
    severidad: "warning",
    resuelto: false,
    stack: "ValidationError: unsupported file format\n  at cv/parser.js:121\n  at parseCandidateCv()",
  },
  {
    id: "e5",
    timestamp: "2026-06-12 12:22",
    agente: "Legal Review Bot",
    tipo: "critical",
    descripcion: "Memoria insuficiente durante analisis de clausulas.",
    severidad: "critical",
    resuelto: false,
    stack: "MemoryError: heap limit reached\n  at legal/analyzer.js:230\n  at extractClauses()",
  },
  {
    id: "e6",
    timestamp: "2026-06-12 13:05",
    agente: "Sales Navigator",
    tipo: "timeout",
    descripcion: "Retraso en scoring de leads por lote.",
    severidad: "warning",
    resuelto: false,
    stack: "TimeoutError: scoreLeadBatch\n  at sales/scoring.js:44\n  at async processBatch()",
  },
  {
    id: "e7",
    timestamp: "2026-06-12 13:40",
    agente: "Ops Guardian",
    tipo: "critical",
    descripcion: "Loop de reinicio detectado en monitor de SLA.",
    severidad: "critical",
    resuelto: false,
    stack: "CriticalError: restart loop\n  at ops/monitor.js:300\n  at restartDaemon()",
  },
  {
    id: "e8",
    timestamp: "2026-06-12 14:11",
    agente: "Support Orchestrator",
    tipo: "auth",
    descripcion: "Permisos insuficientes para webhook externo.",
    severidad: "warning",
    resuelto: false,
    stack: "AuthError: forbidden webhook scope\n  at integrations/webhook.js:75\n  at sendUpdate()",
  },
  {
    id: "e9",
    timestamp: "2026-06-12 15:02",
    agente: "FinOps Sentinel",
    tipo: "warning",
    descripcion: "Entrada duplicada detectada en pipeline de gastos.",
    severidad: "warning",
    resuelto: false,
    stack: "DuplicateWarning: duplicated transaction\n  at finance/ingest.js:39\n  at normalizeExpenses()",
  },
  {
    id: "e10",
    timestamp: "2026-06-12 15:44",
    agente: "Hiring Copilot",
    tipo: "timeout",
    descripcion: "Demora al generar resumen de entrevista.",
    severidad: "warning",
    resuelto: false,
    stack: "TimeoutError: summarizeInterview\n  at hr/interviews.js:66\n  at async summarize()",
  },
];

let activeView = "dashboard";
let activeDropdown = null;
let activeModal = false;

const html = document.documentElement;
const body = document.body;

const openSidebarBtn = document.getElementById("openSidebarBtn");
const closeSidebarBtn = document.getElementById("closeSidebarBtn");
const sidebar = document.getElementById("sidebar");
const sidebarBackdrop = document.getElementById("sidebarBackdrop");
const viewTitle = document.getElementById("viewTitle");
const sectionNav = document.getElementById("sectionNav");
const themeToggle = document.getElementById("themeToggle");

const modalOverlay = document.getElementById("modalOverlay");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const modalCloseBtn = document.getElementById("modalCloseBtn");

function currency(value) {
  return new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(value);
}

function statusBadge(status) {
  const map = {
    activo: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
    suspendido: "bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300",
    pendiente: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
    inactivo: "bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200",
    fallando: "bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300",
    warning: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
    critical: "bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300",
    timeout: "bg-violet-100 text-violet-800 dark:bg-violet-900/40 dark:text-violet-300",
    auth: "bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-300",
    validation: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-300",
    resuelto: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
    pasado: "bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200",
  };

  return `<span class="inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${map[status] || map.pendiente}">${status}</span>`;
}

function closeAllDropdowns() {
  if (activeDropdown) {
    activeDropdown.classList.add("hidden");
    activeDropdown = null;
  }
}

function openModal(title, contentHtml) {
  modalTitle.textContent = title;
  modalBody.innerHTML = contentHtml;
  modalOverlay.classList.remove("hidden");
  modalOverlay.classList.add("flex");
  body.classList.add("overflow-hidden");
  activeModal = true;
}

function closeModal() {
  modalOverlay.classList.add("hidden");
  modalOverlay.classList.remove("flex");
  modalBody.innerHTML = "";
  body.classList.remove("overflow-hidden");
  activeModal = false;
}

function renderSidebarButtons() {
  const isDark = html.classList.contains("dark");
  sectionNav.querySelectorAll(".view-btn").forEach((btn) => {
    const view = btn.dataset.view;
    btn.textContent = sectionLabels[view];

    if (view === activeView) {
      btn.classList.add("bg-sky-500", "text-slate-950", "shadow-panel");
      btn.classList.remove("text-slate-300", "text-slate-700", "hover:bg-[#14264a]", "hover:bg-slate-100");
    } else {
      btn.classList.remove("bg-sky-500", "text-slate-950", "shadow-panel");
      if (isDark) {
        btn.classList.add("text-slate-300", "hover:bg-[#14264a]");
      } else {
        btn.classList.add("text-slate-700", "hover:bg-slate-100");
      }
    }
  });
}

function renderDashboard() {
  const activeAgents = agents.filter((a) => a.estado === "activo").length;
  const failingAgents = agents.filter((a) => a.estado === "fallando").length;

  const cards = [
    { label: "Ingresos totales", value: currency(45230), accent: "text-emerald-300", chip: "bg-emerald-500/15", icon: "●", delta: "+12.4%" },
    { label: "Perdidas por descuentos", value: currency(2100), accent: "text-rose-300", chip: "bg-rose-500/15", icon: "●", delta: "-2.1%" },
    { label: "Agentes activos", value: String(activeAgents * 240), accent: "text-sky-300", chip: "bg-sky-500/15", icon: "●", delta: "LIVE" },
    { label: "Agentes fallando", value: String(failingAgents * 6), accent: "text-amber-300", chip: "bg-amber-500/15", icon: "●", delta: "ACTION REQ" },
  ];

  document.getElementById("view-dashboard").innerHTML = `
    <section class="overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.25)] dark:border-[#24365b] dark:bg-[#0b1631] dark:shadow-[0_20px_60px_-35px_rgba(15,23,42,0.9)]">
      <div class="mb-4 border-b border-slate-200 pb-3 dark:border-[#22345a]">
        <h3 class="text-xl font-semibold text-slate-900 dark:text-slate-100">Command Dashboard</h3>
        <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">Real-time heuristics and deployment metrics for the AgentHub ecosystem</p>
      </div>

      <div class="grid gap-3 sm:grid-cols-2">
        ${cards
          .map(
            (card) => `
            <article class="rounded-lg border border-slate-200 bg-slate-50 p-4 transition hover:-translate-y-0.5 dark:border-[#24365b] dark:bg-[#101d3c]">
              <div class="mb-2 flex items-center justify-between">
                <span class="rounded-md px-2 py-0.5 text-[11px] font-bold ${card.chip} ${card.accent}">${card.icon}</span>
                <span class="text-[10px] font-semibold uppercase tracking-[0.16em] ${card.accent}">${card.delta}</span>
              </div>
              <p class="text-[11px] uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">${card.label}</p>
              <p class="mt-1 text-2xl font-bold text-slate-900 dark:text-slate-100">${card.value}</p>
            </article>
          `,
          )
          .join("")}
      </div>

      <section class="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-[#24365b] dark:bg-[#101d3c]">
        <div class="mb-3 flex items-center justify-between">
          <h4 class="text-sm font-semibold text-slate-900 dark:text-slate-100">Weekly Activity</h4>
          <div class="flex gap-1 text-[10px]">
            <span class="rounded bg-slate-200 px-2 py-1 text-slate-600 dark:bg-[#1c2b4d] dark:text-slate-300">D</span>
            <span class="rounded bg-[#8ea4ff] px-2 py-1 font-semibold text-slate-900">W</span>
            <span class="rounded bg-slate-200 px-2 py-1 text-slate-600 dark:bg-[#1c2b4d] dark:text-slate-300">M</span>
          </div>
      </div>
        <div class="flex h-48 w-full items-center justify-center rounded-md border border-dashed border-slate-300 text-center text-xs font-semibold tracking-[0.16em] text-slate-500 dark:border-[#2f4470] dark:text-slate-400">
          WEEKLY ACTIVITY OVERVIEW<br/>Data visualization mockup
        </div>
      </section>

      <div class="mt-4 grid gap-3 lg:grid-cols-[1.6fr_0.8fr]">
        <section class="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-[#24365b] dark:bg-[#101d3c]">
          <div class="mb-3 flex items-center justify-between">
            <h4 class="text-sm font-semibold text-slate-900 dark:text-slate-100">Deployment Log</h4>
            <button class="text-xs font-semibold text-sky-300">View Full Log</button>
          </div>
          <ul class="space-y-2 text-xs text-slate-600 dark:text-slate-300">
            <li class="flex items-start justify-between rounded-md border border-slate-200 bg-white px-3 py-2 dark:border-[#273a63] dark:bg-[#0e1a36]"><span>12:43:01 Agent alpha-9 initialized skill NLP_PRO_V2</span><span class="text-slate-400 dark:text-slate-500">⋮</span></li>
            <li class="flex items-start justify-between rounded-md border border-slate-200 bg-white px-3 py-2 dark:border-[#273a63] dark:bg-[#0e1a36]"><span>12:44:12 System core-svc reported timeout on shard 04-B</span><span class="text-slate-400 dark:text-slate-500">⋮</span></li>
            <li class="flex items-start justify-between rounded-md border border-slate-200 bg-white px-3 py-2 dark:border-[#273a63] dark:bg-[#0e1a36]"><span>12:48:55 Batch optimization complete for 45 active instances</span><span class="text-slate-400 dark:text-slate-500">⋮</span></li>
          </ul>
        </section>

        <aside class="rounded-lg border border-indigo-400/40 bg-gradient-to-b from-indigo-500 to-indigo-700 p-4 text-indigo-50">
          <p class="text-xs font-semibold uppercase tracking-[0.14em]">Upgrade Command Protocol</p>
          <p class="mt-2 text-sm leading-relaxed">A new intelligence kernel is available for deployment. Optimize your agent workforce now.</p>
          <button class="mt-4 w-full rounded-md bg-indigo-100/90 px-3 py-2 text-xs font-bold uppercase tracking-[0.12em] text-indigo-900">Deploy Kernel v4.2</button>
        </aside>
      </div>
    </section>
  `;
}

function renderUsers() {
  const activeCount = users.filter((u) => u.estado === "activo").length;
  const tableRows = users
    .map(
      (u, index) => `
      <tr class="border-b border-slate-200 text-slate-700 transition hover:bg-slate-100 dark:border-[#1f2c4e] dark:text-slate-200 dark:hover:bg-[#182443]">
        <td class="px-4 py-3 font-medium">
          <div class="flex items-center gap-2">
            <span class="inline-flex h-6 w-6 items-center justify-center rounded-full bg-sky-100 text-[11px] font-semibold text-sky-700 dark:bg-sky-500/25 dark:text-sky-200">${u.nombre.split(" ").map((p) => p[0]).join("")}</span>
            ${u.nombre}
          </div>
        </td>
        <td class="px-4 py-3 text-sm text-slate-600 dark:text-slate-300">${u.email}</td>
        <td class="px-4 py-3">
          <span class="inline-flex rounded-md border border-sky-300 bg-sky-50 px-2 py-0.5 text-[11px] uppercase tracking-wider text-sky-700 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-200">${u.plan}</span>
        </td>
        <td class="px-4 py-3">${statusBadge(u.estado)}</td>
        <td class="relative px-4 py-3 text-right">
          <button data-dropdown-trigger="user-${u.id}" class="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-sm text-slate-700 hover:bg-slate-100 dark:border-[#273862] dark:bg-[#111b34] dark:text-slate-200 dark:hover:bg-[#1a2a4e]">&#8942;</button>
          <div data-dropdown="user-${u.id}" class="absolute right-4 z-20 mt-2 hidden w-40 rounded-lg border border-slate-200 bg-white p-1 shadow-xl dark:border-[#2b3a62] dark:bg-[#111b34]">
            <button data-user-detail="${u.id}" class="block w-full rounded-md px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-[#1a2a4e]">Ver detalle</button>
            <button data-user-delete="${u.id}" class="block w-full rounded-md px-3 py-2 text-left text-sm text-rose-600 hover:bg-rose-50 dark:text-rose-300 dark:hover:bg-rose-900/30">Eliminar</button>
          </div>
        </td>
      </tr>
    `,
    )
    .join("");

  document.getElementById("view-usuarios").innerHTML = `
    <section class="overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.25)] dark:border-[#24365b] dark:bg-[#0b1631] dark:shadow-[0_20px_60px_-35px_rgba(15,23,42,0.9)]">
      <div class="mb-4 grid gap-3 md:grid-cols-4">
        <article class="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-[#24365b] dark:bg-[#101d3c]">
          <p class="text-[11px] uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">Total Users</p>
          <p class="mt-1 text-2xl font-semibold text-slate-900 dark:text-slate-100">${users.length}</p>
        </article>
        <article class="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-[#24365b] dark:bg-[#101d3c]">
          <p class="text-[11px] uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">Active Sessions</p>
          <p class="mt-1 text-2xl font-semibold text-slate-900 dark:text-slate-100">${activeCount * 57}</p>
        </article>
        <article class="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-[#24365b] dark:bg-[#101d3c]">
          <p class="text-[11px] uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">Revenue (M)</p>
          <p class="mt-1 text-2xl font-semibold text-slate-900 dark:text-slate-100">12.4k</p>
        </article>
        <article class="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-[#24365b] dark:bg-[#101d3c]">
          <p class="text-[11px] uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">Growth</p>
          <p class="mt-1 text-2xl font-semibold text-emerald-400">+12.5%</p>
        </article>
      </div>

      <div class="rounded-lg border border-slate-200 bg-white dark:border-[#24365b] dark:bg-[#101b36]">
        <div class="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-[#24365b]">
          <p class="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">User Directory</p>
          <button class="rounded-md border border-sky-300 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-700 dark:border-sky-500/40 dark:bg-sky-500/20 dark:text-sky-100">Add New User</button>
        </div>

        <div class="overflow-x-auto">
          <table class="min-w-full text-sm">
            <thead class="text-left text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <tr>
                <th class="px-4 py-3">Nombre</th>
                <th class="px-4 py-3">Email</th>
                <th class="px-4 py-3">Plan</th>
                <th class="px-4 py-3">Estado</th>
                <th class="px-4 py-3 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody>${tableRows}</tbody>
          </table>
        </div>

        <div class="flex items-center justify-between border-t border-slate-200 px-4 py-3 text-xs text-slate-500 dark:border-[#24365b] dark:text-slate-400">
          <span>Showing 1 of ${users.length} users</span>
          <div class="flex items-center gap-1">
            <button class="rounded border border-[#2b3a62] px-2 py-1">Prev</button>
            <button class="rounded border border-[#2b3a62] bg-slate-200 px-2 py-1 text-slate-900">1</button>
            <button class="rounded border border-[#2b3a62] px-2 py-1">2</button>
            <button class="rounded border border-[#2b3a62] px-2 py-1">Next</button>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderAgents() {
  const cards = agents
    .map(
      (a) => `
      <article class="rounded-lg border border-slate-200 bg-slate-50 p-4 transition hover:border-slate-300 dark:border-[#24365b] dark:bg-[#101d3c] dark:hover:border-[#365088]">
        <div class="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
          <div class="min-w-0 flex-1">
            <div class="mb-2 flex items-center gap-2">
              <h4 class="truncate text-base font-semibold text-slate-900 dark:text-slate-100">${a.nombre}</h4>
              ${statusBadge(a.estado)}
            </div>
            <p class="text-sm text-slate-600 dark:text-slate-300">Propietario: ${a.propietario}</p>
          </div>
          <div class="relative ml-auto flex items-center gap-2">
            <button data-agent-toggle="${a.id}" class="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-100 dark:border-[#2b3d65] dark:bg-[#0e1a36] dark:text-slate-200 dark:hover:bg-[#1a2a4e]">Ver skills</button>
            <button data-dropdown-trigger="agent-${a.id}" class="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-100 dark:border-[#2b3d65] dark:bg-[#0e1a36] dark:text-slate-200 dark:hover:bg-[#1a2a4e]">&#8942;</button>
            <div data-dropdown="agent-${a.id}" class="absolute right-0 top-10 z-20 hidden w-44 rounded-lg border border-slate-200 bg-white p-1 shadow-xl dark:border-[#2b3d65] dark:bg-[#111b34]">
              <button data-agent-config="${a.id}" class="block w-full rounded-md px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-[#1a2a4e]">Configurar</button>
              <button data-agent-delete="${a.id}" class="block w-full rounded-md px-3 py-2 text-left text-sm text-rose-600 hover:bg-rose-50 dark:text-rose-300 dark:hover:bg-rose-900/30">Eliminar</button>
            </div>
          </div>
        </div>
        <div data-agent-skills="${a.id}" class="max-h-0 overflow-hidden opacity-0 transition-all duration-300">
          <div class="mt-3 flex flex-wrap gap-2 border-t border-slate-200 pt-3 dark:border-[#2a3c62]">
            ${a.skills
              .map(
                (s) =>
                  `<span class="rounded-full border border-slate-300 bg-white px-3 py-1 text-xs font-medium text-slate-700 dark:border-[#30446f] dark:bg-[#0d1933] dark:text-slate-200">${s}</span>`,
              )
              .join("")}
          </div>
        </div>
      </article>
    `,
    )
    .join("");

  document.getElementById("view-agentes").innerHTML = `
    <section class="overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.25)] dark:border-[#24365b] dark:bg-[#0b1631] dark:shadow-[0_20px_60px_-35px_rgba(15,23,42,0.9)]">
      <div class="mb-4 border-b border-slate-200 pb-3 dark:border-[#22345a]">
        <h3 class="text-xl font-semibold text-slate-900 dark:text-slate-100">Agent Management</h3>
        <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">Configura estado, skills activas y comportamiento operativo por agente.</p>
      </div>
      <div class="space-y-3">${cards}</div>
    </section>
  `;
}

function renderSkills() {
  const cards = skills
    .map(
      (s) => `
      <article class="rounded-lg border border-slate-200 bg-slate-50 p-4 transition hover:border-slate-300 dark:border-[#24365b] dark:bg-[#101d3c] dark:hover:border-[#365088]">
        <div class="mb-3 flex items-start justify-between gap-2">
          <div>
            <h4 class="text-base font-semibold text-slate-900 dark:text-slate-100">${s.nombre}</h4>
            <p class="mt-1 text-sm text-slate-600 dark:text-slate-300">${s.descripcion}</p>
          </div>
          <div class="relative">
            <button data-dropdown-trigger="skill-${s.id}" class="rounded-md border border-slate-300 bg-white px-3 py-1 text-sm text-slate-700 hover:bg-slate-100 dark:border-[#2b3d65] dark:bg-[#0e1a36] dark:text-slate-200 dark:hover:bg-[#1a2a4e]">&#8942;</button>
            <div data-dropdown="skill-${s.id}" class="absolute right-0 z-20 mt-2 hidden w-40 rounded-lg border border-slate-200 bg-white p-1 shadow-xl dark:border-[#2b3d65] dark:bg-[#111b34]">
              <button data-skill-detail="${s.id}" class="block w-full rounded-md px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-[#1a2a4e]">Ver detalle</button>
              <button data-skill-delete="${s.id}" class="block w-full rounded-md px-3 py-2 text-left text-sm text-rose-600 hover:bg-rose-50 dark:text-rose-300 dark:hover:bg-rose-900/30">Eliminar</button>
            </div>
          </div>
        </div>
        <div class="flex items-center justify-between gap-2 pt-1">
          <span class="inline-flex rounded-full border border-sky-300 bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 dark:border-sky-400/40 dark:bg-sky-500/10 dark:text-sky-200">${s.adopcion} agentes</span>
          <span class="text-[10px] uppercase tracking-[0.14em] text-slate-500 dark:text-slate-500">Skill module</span>
        </div>
      </article>
    `,
    )
    .join("");

  document.getElementById("view-skills").innerHTML = `
    <section class="overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.25)] dark:border-[#24365b] dark:bg-[#0b1631] dark:shadow-[0_20px_60px_-35px_rgba(15,23,42,0.9)]">
      <div class="mb-4 border-b border-slate-200 pb-3 dark:border-[#22345a]">
        <h3 class="text-xl font-semibold text-slate-900 dark:text-slate-100">Skills Catalog</h3>
        <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">Administra capacidades reutilizables para estandarizar tareas y resultados entre agentes.</p>
      </div>
      <section class="mb-4 rounded-lg border border-sky-300 bg-sky-50 p-4 text-sm text-sky-900 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-100">
        Una skill en AgentHub es una capacidad reutilizable que amplifica lo que puede hacer un agente en un flujo de negocio.
      </section>
      <div class="grid gap-4 md:grid-cols-2">${cards}</div>
    </section>
  `;
}

function renderContracts() {
  const rows = contracts
    .map((c) => {
      const total = c.skills.reduce((acc, sk) => acc + sk.precio, 0);
      return `
      <tr class="border-b border-slate-200 text-slate-700 hover:bg-slate-100 dark:border-[#1f2c4e] dark:text-slate-200 dark:hover:bg-[#182443]">
        <td class="px-4 py-3 font-medium">${c.cliente}</td>
        <td class="px-4 py-3">${c.agente}</td>
        <td class="px-4 py-3"><span class="rounded-md border border-sky-300 bg-sky-50 px-2 py-0.5 text-[11px] text-sky-700 dark:border-sky-500/35 dark:bg-sky-500/10 dark:text-sky-200">${c.skills.length} skills</span></td>
        <td class="px-4 py-3 text-sm text-slate-600 dark:text-slate-300">${c.fechas}</td>
        <td class="px-4 py-3 font-semibold text-slate-900 dark:text-slate-100">${currency(total)}</td>
        <td class="relative px-4 py-3 text-right">
          <button data-dropdown-trigger="contract-${c.id}" class="rounded-md border border-slate-300 bg-white px-3 py-1 text-sm text-slate-700 hover:bg-slate-100 dark:border-[#2b3d65] dark:bg-[#0e1a36] dark:text-slate-200 dark:hover:bg-[#1a2a4e]">&#8942;</button>
          <div data-dropdown="contract-${c.id}" class="absolute right-4 z-20 mt-2 hidden w-40 rounded-lg border border-slate-200 bg-white p-1 shadow-xl dark:border-[#2b3d65] dark:bg-[#111b34]">
            <button data-contract-detail="${c.id}" class="block w-full rounded-md px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-[#1a2a4e]">Ver detalle</button>
          </div>
        </td>
      </tr>
      `;
    })
    .join("");

  document.getElementById("view-contratos").innerHTML = `
    <section class="overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.25)] dark:border-[#24365b] dark:bg-[#0b1631] dark:shadow-[0_20px_60px_-35px_rgba(15,23,42,0.9)]">
      <div class="mb-4 border-b border-slate-200 pb-3 dark:border-[#22345a]">
        <h3 class="text-xl font-semibold text-slate-900 dark:text-slate-100">Agent Contracts</h3>
        <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">Seguimiento de contratos activos y pasados con desglose por skill.</p>
      </div>
      <div class="overflow-x-auto rounded-lg border border-slate-200 bg-white dark:border-[#24365b] dark:bg-[#101b36]">
        <table class="min-w-full text-sm">
          <thead class="text-left text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <tr>
              <th class="px-4 py-3">Cliente</th>
              <th class="px-4 py-3">Agente alquilado</th>
              <th class="px-4 py-3">Skills contratadas</th>
              <th class="px-4 py-3">Fechas del contrato</th>
              <th class="px-4 py-3">Importe total</th>
              <th class="px-4 py-3 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </section>
  `;
}

function renderErrors() {
  const rows = errors
    .map(
      (e) => `
      <tr class="border-b border-slate-200 dark:border-[#1f2c4e] ${e.resuelto ? "opacity-45" : ""}">
        <td class="px-4 py-3 text-sm text-slate-600 dark:text-slate-300">${e.timestamp}</td>
        <td class="px-4 py-3 font-medium text-slate-900 dark:text-slate-100 ${e.resuelto ? "line-through" : ""}">${e.agente}</td>
        <td class="px-4 py-3">${statusBadge(e.tipo)}</td>
        <td class="px-4 py-3 text-sm text-slate-600 dark:text-slate-300">${e.descripcion}</td>
        <td class="px-4 py-3">${statusBadge(e.severidad)} ${e.resuelto ? statusBadge("resuelto") : ""}</td>
        <td class="relative px-4 py-3 text-right">
          <button data-dropdown-trigger="error-${e.id}" class="rounded-md border border-slate-300 bg-white px-3 py-1 text-sm text-slate-700 hover:bg-slate-100 dark:border-[#2b3d65] dark:bg-[#0e1a36] dark:text-slate-200 dark:hover:bg-[#1a2a4e]">&#8942;</button>
          <div data-dropdown="error-${e.id}" class="absolute right-4 z-20 mt-2 hidden w-44 rounded-lg border border-slate-200 bg-white p-1 shadow-xl dark:border-[#2b3d65] dark:bg-[#111b34]">
            <button data-error-detail="${e.id}" class="block w-full rounded-md px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-[#1a2a4e]">Ver detalle</button>
            <button data-error-resolve="${e.id}" class="block w-full rounded-md px-3 py-2 text-left text-sm text-emerald-600 hover:bg-emerald-50 dark:text-emerald-300 dark:hover:bg-emerald-900/20">Marcar como resuelto</button>
          </div>
        </td>
      </tr>
    `,
    )
    .join("");

  document.getElementById("view-errores").innerHTML = `
    <section class="overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.25)] dark:border-[#24365b] dark:bg-[#0b1631] dark:shadow-[0_20px_60px_-35px_rgba(15,23,42,0.9)]">
      <div class="mb-4 border-b border-slate-200 pb-3 dark:border-[#22345a]">
        <h3 class="text-xl font-semibold text-slate-900 dark:text-slate-100">Error Log</h3>
        <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">Monitorea severidad, trazas y estado de resolucion de incidentes.</p>
      </div>
      <div class="overflow-x-auto rounded-lg border border-slate-200 bg-white dark:border-[#24365b] dark:bg-[#101b36]">
        <table class="min-w-full text-sm">
          <thead class="text-left text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <tr>
              <th class="px-4 py-3">Timestamp</th>
              <th class="px-4 py-3">Agente</th>
              <th class="px-4 py-3">Tipo</th>
              <th class="px-4 py-3">Descripcion</th>
              <th class="px-4 py-3">Severidad</th>
              <th class="px-4 py-3 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </section>
  `;
}

function renderAllViews() {
  renderDashboard();
  renderUsers();
  renderAgents();
  renderSkills();
  renderContracts();
  renderErrors();
}

function setActiveView(view) {
  activeView = view;
  document.querySelectorAll(".section-view").forEach((section) => {
    const isActive = section.id === `view-${view}`;
    section.classList.toggle("hidden", !isActive);
  });
  viewTitle.textContent = sectionLabels[view];
  renderSidebarButtons();
  closeAllDropdowns();
}

function openSidebar() {
  sidebar.classList.remove("-translate-x-full");
  sidebarBackdrop.classList.remove("hidden");
}

function closeSidebar() {
  sidebar.classList.add("-translate-x-full");
  sidebarBackdrop.classList.add("hidden");
}

function applyStoredTheme() {
  const stored = localStorage.getItem("agenthub-theme");
  if (stored === "light") {
    html.classList.remove("dark");
  } else {
    // Base oscura por defecto si no hay preferencia guardada.
    html.classList.add("dark");
  }
  updateThemeButtonLabel();
}

function toggleTheme() {
  html.classList.toggle("dark");
  localStorage.setItem("agenthub-theme", html.classList.contains("dark") ? "dark" : "light");
  updateThemeButtonLabel();
  renderSidebarButtons();
}

function updateThemeButtonLabel() {
  themeToggle.textContent = html.classList.contains("dark") ? "Cambiar a claro" : "Cambiar a oscuro";
}

document.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-dropdown-trigger]");
  const inDropdown = event.target.closest("[data-dropdown]");

  if (trigger) {
    const id = trigger.dataset.dropdownTrigger;
    const menu = document.querySelector(`[data-dropdown="${id}"]`);
    if (!menu) return;

    const isAlreadyOpen = activeDropdown === menu && !menu.classList.contains("hidden");
    closeAllDropdowns();
    if (!isAlreadyOpen) {
      menu.classList.remove("hidden");
      activeDropdown = menu;
    }
    return;
  }

  if (!inDropdown) {
    closeAllDropdowns();
  }

  const userDetail = event.target.closest("[data-user-detail]");
  if (userDetail) {
    const selected = users.find((u) => u.id === userDetail.dataset.userDetail);
    if (!selected) return;
    openModal(
      `Detalle de usuario: ${selected.nombre}`,
      `<div class="space-y-2 text-sm">
        <p><strong>Email:</strong> ${selected.email}</p>
        <p><strong>Plan:</strong> ${selected.plan}</p>
        <p><strong>Estado:</strong> ${selected.estado}</p>
        <p><strong>Pais:</strong> ${selected.pais}</p>
        <p><strong>Ultima actividad:</strong> ${selected.ultimaActividad}</p>
        <p><strong>Metadata mock:</strong> user_id=${selected.id}; source=manual_import</p>
      </div>`,
    );
    closeAllDropdowns();
    return;
  }

  const userDelete = event.target.closest("[data-user-delete]");
  if (userDelete) {
    const index = users.findIndex((u) => u.id === userDelete.dataset.userDelete);
    if (index >= 0) {
      users.splice(index, 1);
      renderUsers();
    }
    closeAllDropdowns();
    return;
  }

  const agentToggle = event.target.closest("[data-agent-toggle]");
  if (agentToggle) {
    const panel = document.querySelector(`[data-agent-skills="${agentToggle.dataset.agentToggle}"]`);
    if (!panel) return;
    const isOpen = panel.classList.contains("max-h-40");
    if (isOpen) {
      panel.classList.remove("max-h-40", "opacity-100");
      panel.classList.add("max-h-0", "opacity-0");
      agentToggle.textContent = "Ver skills";
    } else {
      panel.classList.remove("max-h-0", "opacity-0");
      panel.classList.add("max-h-40", "opacity-100");
      agentToggle.textContent = "Ocultar skills";
    }
    return;
  }

  const agentConfig = event.target.closest("[data-agent-config]");
  if (agentConfig) {
    const selected = agents.find((a) => a.id === agentConfig.dataset.agentConfig);
    if (!selected) return;
    openModal(
      `Prompt de sistema: ${selected.nombre}`,
      `<div class="space-y-3">
        <p class="text-sm text-slate-300">Edita el prompt de sistema para simular cambios de configuracion del agente.</p>
        <textarea class="h-40 w-full rounded-xl border border-[#2b3d65] bg-[#0b1631] p-3 text-sm text-slate-100 outline-none focus:border-sky-400" spellcheck="false">${selected.prompt}</textarea>
      </div>`,
    );
    closeAllDropdowns();
    return;
  }

  const agentDelete = event.target.closest("[data-agent-delete]");
  if (agentDelete) {
    const index = agents.findIndex((a) => a.id === agentDelete.dataset.agentDelete);
    if (index >= 0) {
      agents.splice(index, 1);
      renderAgents();
      renderDashboard();
    }
    closeAllDropdowns();
    return;
  }

  const skillDetail = event.target.closest("[data-skill-detail]");
  if (skillDetail) {
    const selected = skills.find((s) => s.id === skillDetail.dataset.skillDetail);
    if (!selected) return;
    openModal(
      `Detalle de skill: ${selected.nombre}`,
      `<div class="space-y-3 text-sm">
        <p><strong>Descripcion:</strong> ${selected.descripcion}</p>
        <p><strong>Casos de uso:</strong> ${selected.casosUso}</p>
        <p><strong>Limitaciones:</strong> ${selected.limitaciones}</p>
        <p><strong>Version mock:</strong> v0.9-beta</p>
      </div>`,
    );
    closeAllDropdowns();
    return;
  }

  const skillDelete = event.target.closest("[data-skill-delete]");
  if (skillDelete) {
    const index = skills.findIndex((s) => s.id === skillDelete.dataset.skillDelete);
    if (index >= 0) {
      skills.splice(index, 1);
      renderSkills();
    }
    closeAllDropdowns();
    return;
  }

  const contractDetail = event.target.closest("[data-contract-detail]");
  if (contractDetail) {
    const selected = contracts.find((c) => c.id === contractDetail.dataset.contractDetail);
    if (!selected) return;
    const subtotalList = selected.skills
      .map((sk) => `<li class="flex justify-between border-b border-slate-200 py-1 dark:border-slate-700"><span>${sk.nombre}</span><span>${currency(sk.precio)}</span></li>`)
      .join("");
    const total = selected.skills.reduce((sum, sk) => sum + sk.precio, 0);
    openModal(
      `Detalle de contrato: ${selected.cliente}`,
      `<div class="space-y-3 text-sm">
        <p><strong>Cliente:</strong> ${selected.cliente}</p>
        <p><strong>Agente:</strong> ${selected.agente}</p>
        <p><strong>Periodo:</strong> ${selected.fechas}</p>
        <ul>${subtotalList}</ul>
        <p class="text-right text-base font-bold">Total final: ${currency(total)}</p>
      </div>`,
    );
    closeAllDropdowns();
    return;
  }

  const errorDetail = event.target.closest("[data-error-detail]");
  if (errorDetail) {
    const selected = errors.find((e) => e.id === errorDetail.dataset.errorDetail);
    if (!selected) return;
    openModal(
      `Traza de error: ${selected.agente}`,
      `<pre class="whitespace-pre-wrap rounded-xl bg-slate-100 p-3 text-sm dark:bg-slate-800">${selected.stack}</pre>`,
    );
    closeAllDropdowns();
    return;
  }

  const errorResolve = event.target.closest("[data-error-resolve]");
  if (errorResolve) {
    const selected = errors.find((e) => e.id === errorResolve.dataset.errorResolve);
    if (selected) {
      selected.resuelto = true;
      renderErrors();
    }
    closeAllDropdowns();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && activeModal) {
    closeModal();
  }
});

sectionNav.addEventListener("click", (event) => {
  const button = event.target.closest("[data-view]");
  if (!button) return;
  setActiveView(button.dataset.view);
  closeSidebar();
});

openSidebarBtn.addEventListener("click", openSidebar);
closeSidebarBtn.addEventListener("click", closeSidebar);
sidebarBackdrop.addEventListener("click", closeSidebar);

themeToggle.addEventListener("click", toggleTheme);

modalCloseBtn.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", (event) => {
  if (event.target === modalOverlay) {
    closeModal();
  }
});

applyStoredTheme();
renderAllViews();
renderSidebarButtons();
setActiveView("dashboard");