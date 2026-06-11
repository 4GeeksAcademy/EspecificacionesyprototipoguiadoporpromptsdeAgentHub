# SPECS - Panel de Administracion AgentHub

## 1) Descripcion del producto

AgentHub es una plataforma SaaS para alquilar agentes de IA preconfigurados que pueden equiparse con skills para resolver tareas de negocio.

Este entregable define un prototipo frontend del panel de administracion interno de AgentHub. El usuario administrador necesita revisar metricas globales, gestionar usuarios, gestionar agentes y skills, auditar contratos y monitorear errores operativos.

El objetivo de este documento es fijar reglas claras de implementacion antes del HTML para que cualquier agente de codigo o desarrollador pueda construir la interfaz sin ambiguedades.

## 2) Stack tecnologico y restricciones

- HTML5 para estructura del prototipo.
- Tailwind CSS via CDN para estilos y sistema visual.
- JavaScript vanilla para interactividad (sin frameworks).
- Sin backend y sin llamadas a API.
- Todos los datos son hardcodeados en el frontend.
- La interfaz debe soportar modo claro y modo oscuro mediante utilidades `dark:` de Tailwind.
- Navegacion lateral persistente y barra superior fija para acciones globales.

## 3) Estructura global de layout

- Sidebar izquierda persistente con enlaces a 6 secciones: Dashboard, Gestion de usuarios, Gestion de agentes, Skills, Contrataciones de agentes, Log de errores.
- Topbar con titulo de vista y toggle de tema claro/oscuro.
- Contenido principal a la derecha del sidebar, cambiando por seccion.
- Diseno responsive: en desktop sidebar visible; en mobile sidebar colapsable con boton de apertura/cierre.

## 4) Especificaciones por seccion

### 4.1 Dashboard

1. Mostrar una cuadricula de 4 tarjetas de metrica (2x2 en desktop, 1 columna en mobile) con: ingresos del mes, perdida por descuentos/cupones, agentes activos, agentes fallando.
2. Cada tarjeta incluye icono, etiqueta, valor hardcodeado y color de acento distinto por tipo de metrica.
3. Las tarjetas deben usar estilo de panel (fondo, borde, sombra suave y estado hover sutil).
4. Debajo de las tarjetas, incluir un bloque placeholder de grafico de actividad semanal con alto visible, etiqueta centrada y borde discontinuo.
5. El placeholder de grafico debe adaptarse a modo claro/oscuro sin perder contraste.

### 4.2 Gestion de usuarios

1. Renderizar una tabla con columnas: Nombre, Email, Plan, Estado y Acciones.
2. Cada fila incluye un dropdown de acciones activado por boton `⋮` con opciones: Ver detalle y Eliminar.
3. Al seleccionar Ver detalle, abrir modal overlay con registro completo del usuario (datos basicos, plan, estado y metadatos hardcodeados).
4. El modal se cierra por boton de cerrar y por clic en backdrop.
5. El estado de usuario debe mostrarse con badge visual (activo/suspendido/pendiente) con codigos de color.

### 4.3 Gestion de agentes

1. Mostrar listado de agentes con: nombre del agente, propietario, estado (activo/inactivo/fallando), skills asociadas y acciones.
2. Las skills deben aparecer colapsadas por defecto en cada fila/tarjeta de agente.
3. Un control expandible revela las skills con transicion suave de altura/opacidad.
4. Dropdown por agente con opciones: Configurar y Eliminar.
5. Al elegir Configurar, abrir modal con prompt de sistema del agente (texto hardcodeado multilinea).

### 4.4 Skills

1. Mostrar catalogo de skills en formato lista o tarjetas con: nombre, descripcion breve y cantidad de agentes con esa skill habilitada.
2. Incluir un bloque explicativo corto dentro de la vista: que es una skill en AgentHub y para que se usa.
3. Cada skill incluye dropdown de acciones con opciones: Ver detalle y Eliminar.
4. Ver detalle abre modal con informacion ampliada (casos de uso, limitaciones, version mock).
5. El contador de adopcion de skill se representa visualmente con chip o badge numerico.

### 4.5 Contrataciones de agentes

1. Renderizar tabla de contratos activos y pasados con columnas: Cliente, Agente alquilado, Skills contratadas, Fechas del contrato, Importe total y Acciones.
2. La columna de skills contratadas muestra un resumen compacto (ejemplo: 3 skills) y permite ver detalle desde acciones.
3. Cada fila tiene dropdown de acciones; opcion minima: Ver detalle.
4. Ver detalle abre modal con desglose completo del contrato: cliente, agente, periodo, subtotal por skill, total final.
5. El desglose de skills en modal debe listar cada skill con precio individual hardcodeado.

### 4.6 Log de errores

1. Mostrar registro de errores con campos: timestamp, nombre del agente, tipo de error y descripcion breve.
2. Cada error debe incluir badge de severidad/tipo con codigo de color (ejemplo: warning, critical, timeout, auth).
3. Cada entrada tiene dropdown de acciones con: Ver detalle y Marcar como resuelto.
4. Ver detalle abre modal con traza completa del error (stack trace hardcodeado multilinea).
5. Marcar como resuelto actualiza visualmente la fila (estado resuelto y atenuacion) sin backend.

## 5) Inventario de componentes reutilizables

- Sidebar persistente / colapsable.
- Topbar con titulo y toggle de tema.
- Tarjeta de metrica.
- Tabla de datos responsive.
- Dropdown de acciones (`⋮`).
- Modal base (header, body, footer opcional, boton cerrar, backdrop).
- Badge de estado/severidad.
- Chip de skill.
- Fila o tarjeta de agente con bloque de skills colapsable.
- Placeholder de grafico semanal.
- Boton primario/secundario/destructivo.

## 6) Reglas de interaccion

- Solo un dropdown abierto a la vez por vista; abrir uno nuevo cierra el anterior.
- Clic fuera de dropdown lo cierra.
- Modales bloquean scroll de fondo mientras estan abiertos.
- `Escape` cierra modal activo.
- Clic en backdrop cierra modal.
- Toggle de tema aplica/remueve clase `dark` en raiz y afecta toda la interfaz.
- El estado del tema puede persistirse en `localStorage` para mantener preferencia al recargar.

## 7) Datos mock

- Definir arreglos hardcodeados en JS para usuarios, agentes, skills, contratos y errores.
- Usar ids estables por entidad para enlazar acciones de dropdown y modales.
- Incluir datos suficientes para validar interfaz (minimo recomendado: 6 usuarios, 6 agentes, 8 skills, 6 contratos, 10 errores).

## 8) Criterios de aceptacion (checklist verificable)

1. Existe sidebar persistente con acceso visible a las 6 secciones requeridas.
2. Existe toggle en topbar que cambia completamente entre modo claro y oscuro usando clases `dark:`.
3. Dashboard muestra exactamente 4 tarjetas de metrica con valores hardcodeados y un area placeholder para grafico semanal.
4. Gestion de usuarios muestra tabla con Nombre, Email, Plan, Estado y Acciones.
5. Cada fila de usuarios tiene dropdown funcional con Ver detalle y Eliminar.
6. Ver detalle de usuario abre modal y puede cerrarse con boton y con clic en backdrop.
7. Gestion de agentes muestra nombre, propietario, estado y skills colapsadas por defecto.
8. El control expandible de skills en agentes funciona con transicion visible.
9. Accion Configurar de agentes abre modal con prompt de sistema hardcodeado.
10. Seccion Skills muestra nombre, descripcion y cantidad de agentes por skill, mas explicacion de que es una skill.
11. Seccion Contrataciones muestra cliente, agente, skills, fechas e importe total; Ver detalle abre modal con desglose por skill y precio individual.
12. Log de errores muestra timestamp, agente, tipo, descripcion y badges por severidad/tipo.
13. Ver detalle de error abre modal con traza completa y Marcar como resuelto cambia estado visual de la entrada.
14. Todos los datos visibles del panel son mock/hardcodeados y no hay consumo de API.
15. El prototipo funciona en desktop y mobile sin romper navegacion ni componentes interactivos.

## 9) Orden de implementacion sugerido

1. Construir layout base (sidebar + topbar + contenedor principal).
2. Implementar sistema de tema claro/oscuro.
3. Construir componentes reutilizables (dropdown, modal, badge, tabla).
4. Implementar las 6 secciones con datos mock.
5. Conectar interacciones (dropdowns, modales, colapsables, marcado de resuelto).
6. Ajustar responsive y validar criterios de aceptacion.
