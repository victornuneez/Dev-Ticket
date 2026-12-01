# Dev-Ticket

**[▶ Probar demo web](https://victornuneez.github.io/Dev-Ticket/)** · [Ver mini-framework Apheleia](https://github.com/victornuneez/Framework--Apheleia)

> Podés abrir esta demo directamente en el navegador, también desde el celular.

Dev-Ticket es una aplicación web para la gestión de tareas de desarrollo, construida utilizando **[Apheleia](https://github.com/victornuneez/Framework--Apheleia)**, un mini-framework de UI declarativa desarrollado desde cero con JavaScript.

La aplicación funciona como un ejemplo práctico de las capacidades de Apheleia, utilizando:

- Virtual DOM.
- JSX.
- Componentes funcionales.
- Reconciliación.
- Store global de estado.
- Actions y reducer.
- Renderizado declarativo.

---

## Descripción

Dev-Ticket permite crear tareas, asignarlas a un desarrollador y moverlas a través de tres estados:

```text
Nuevos → En Desarrollo → Realizados
```

Cada cambio realizado por el usuario actualiza el estado global de la aplicación.

El store notifica el cambio y la aplicación vuelve a renderizarse mediante el sistema de actualización y reconciliación de Apheleia.

---

## Características

- Crear tareas indicando título y desarrollador asignado.
- Visualizar las tareas organizadas en tres columnas.
- Mover tareas entre los estados:
  - Nuevos
  - En Desarrollo
  - Realizados
- Eliminar tareas realizadas.
- Estado centralizado mediante `createStore`.
- Actions creadas mediante `createAction`.
- Actualización del estado mediante un reducer.
- Renderizado declarativo utilizando JSX.
- Reconciliación del Virtual DOM con el DOM real mediante Apheleia.
- Separación de responsabilidades entre componentes, acciones, reducer y store.

---

## Requisitos

Para ejecutar el proyecto necesitás:

- Node.js
- npm
- Un navegador web moderno

El proyecto utiliza Babel para transformar JSX antes de ejecutarse en el navegador.

---

## Instalación

Cloná el repositorio:

```bash
git clone https://github.com/victornuneez/Dev-Ticket.git
```

Entrá al proyecto:

```bash
cd Dev-Ticket
```

Instalá las dependencias:

```bash
npm install
```

---

## Construcción del proyecto

Dev-Ticket utiliza el sistema de build proporcionado por Apheleia.

Para transformar el código fuente y generar la carpeta `dist/`:

```bash
npm run build
```

El comando ejecuta:

```text
Babel
  ↓
Transformación JSX → JavaScript
  ↓
Generación de dist/
  ↓
build.js
  ↓
Corrección automática de las importaciones .jsx → .js
```

No es necesario modificar manualmente los archivos generados dentro de `dist/`.

---

## Ejecución

Después de construir el proyecto:

```bash
npm run build
```

podés iniciar un servidor HTTP local.

Por ejemplo:

```bash
npx serve .
```

Luego abrí en el navegador la dirección proporcionada por el servidor.

> **Importante:** es necesario utilizar un servidor HTTP porque la aplicación utiliza ES Modules. Abrir `index.html` directamente mediante `file://` puede impedir que los módulos JavaScript se carguen correctamente.

---

## Publicación en GitHub Pages

El workflow `.github/workflows/pages.yml` instala dependencias con `npm ci`, compila el JSX y prepara un sitio estático con `index.html`, `styles.css`, `framework.js` y `dist/`. Las rutas relativas permiten servirlo bajo `/Dev-Ticket/` sin modificar la aplicación.

Para habilitar la publicación, seleccionar **Settings > Pages > Build and deployment > Source > GitHub Actions**. El workflow comprueba la compilación en los pull requests y publica desde `main` después de integrar los cambios; también admite ejecución manual desde Actions.

URL prevista: https://victornuneez.github.io/Dev-Ticket/ (disponible una vez completado el despliegue).

La demo no requiere backend ni credenciales. Las tareas se mantienen en memoria y se pierden al recargar la página.

## Estructura del proyecto

```
Dev-Ticket/
│
├── dist/
│   └── ...                    # Código generado por Babel
│
├── src/
│   ├── components/
│   │   ├── TaskForm.jsx       # Formulario para crear tareas
│   │   ├── Board.jsx          # Tablero y distribución de tareas
│   │   ├── Column.jsx         # Columna de tareas
│   │   └── TaskCard.jsx       # Tarjeta individual de tarea
│   │
│   ├── actions.js             # Action creators
│   ├── App.jsx                # Componente raíz
│   ├── constanst.js           # Estados posibles de una tarea
│   ├── main.jsx               # Punto de entrada
│   ├── reducer.js             # Reducer de tareas
│   └── store.js               # Store global
│
├── framework.js               # Core de Apheleia utilizado por la aplicación
├── babel.config.json
├── build.js
├── styles.css                # Tema cyberpunk púrpura
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

---

## Arquitectura

La aplicación separa las responsabilidades principales de la siguiente manera:

```
                    App.jsx
                       │
          ┌────────────┴────────────┐
          │                         │
      TaskForm.jsx              Board.jsx
                                      │
                         ┌────────────┼────────────┐
                         │            │            │
                     Column.jsx  Column.jsx  Column.jsx
                         │            │            │
                     TaskCard     TaskCard     TaskCard

                       │
                       ▼
                    actions
                       │
                       ▼
                    store
                       │
                       ▼
                    reducer
                       │
                       ▼
                  nuevo estado
                       │
                       ▼
                    render
                       │
                       ▼
                  Apheleia
                       │
                       ▼
                Virtual DOM
                       │
                       ▼
                Reconciliación
                       │
                       ▼
                   DOM real
```

---

## Estado global

El estado principal de la aplicación se encuentra en `store.js`.

El estado inicial contiene las tareas y los desarrolladores disponibles:

```js
const initialState = {
    tasks: [],
    developers: ['Laura', 'Carlos', 'Victor']
};
```

El store se crea utilizando `createStore()` proporcionado por Apheleia:

```js
const store = createStore(taskReducer, initialState);
```

La aplicación utiliza un único store global para centralizar el estado.

---

## Acciones

Las acciones de la aplicación se encuentran en `actions.js`.

Se utilizan tres actions principales:

| Acción | Payload | Descripción |
|---|---|---|
| `CREATE_TASK` | `{ id, title, developer, status }` | Crea una nueva tarea. |
| `MOVE_TASK` | `{ id, newStatus }` | Cambia el estado de una tarea. |
| `DELETE_TASK` | `id` | Elimina una tarea. |

Las acciones se crean mediante `createAction()` de Apheleia.

---

## Reducer

La lógica de actualización del estado se encuentra en `reducer.js`.

`taskReducer` recibe:

```text
estado actual + acción
```

y devuelve:

```text
nuevo estado
```

El reducer maneja las siguientes operaciones.

### `CREATE_TASK`

Agrega la nueva tarea al array `tasks`.

### `MOVE_TASK`

Utiliza `.map()` para recorrer las tareas.

Cuando encuentra una tarea cuyo `id` coincide con el recibido, genera una nueva tarea actualizando su `status`.

Las demás tareas permanecen sin cambios.

### `DELETE_TASK`

Utiliza `.filter()` para crear un nuevo array excluyendo la tarea cuyo `id` coincide con el recibido.

### Acción desconocida

Si el reducer recibe una acción que no reconoce, devuelve el estado actual sin modificaciones.

---

## Estados de una tarea

Los estados posibles se encuentran centralizados en `constanst.js`:

- `NEW`
- `IN_PROGRESS`
- `DONE`

Estos valores permiten evitar repetir strings directamente en diferentes archivos y reducen el riesgo de errores de escritura al comparar estados.

El flujo de una tarea es:

```
NEW
 │
 ▼
IN_PROGRESS
 │
 ▼
DONE
```

---

## Componentes

### `App.jsx`

Es el componente raíz de la aplicación.

Su responsabilidad principal es coordinar la aplicación.

Define los handlers:

- `handleCreateTask`
- `handleMoveTask`
- `handleDeleteTask`

Estos handlers reciben eventos provenientes de los componentes hijos y los convierten en acciones enviadas al store.

También obtiene el estado actual mediante:

```js
store.getState();
```

y pasa los datos necesarios mediante props.

### `TaskForm.jsx`

Es responsable de la creación de nuevas tareas.

El formulario recibe mediante props:

- la lista de desarrolladores;
- `onCreateTask`.

Cuando el usuario crea una tarea:

1. obtiene el título;
2. obtiene el desarrollador seleccionado;
3. ejecuta `onCreateTask(title, developer)`;
4. limpia el campo de título.

El framework utilizado por el proyecto no implementa hooks ni estado local reactivo, por lo que el formulario obtiene los valores de los elementos del DOM.

### `Board.jsx`

Es responsable de organizar las tareas en las tres columnas.

Recibe todas las tareas y las divide según su `status`:

- `NEW`
- `IN_PROGRESS`
- `DONE`

Después crea una `Column` para cada estado.

También delega los handlers de movimiento y eliminación hacia los componentes correspondientes.

### `Column.jsx`

Representa una columna del tablero.

Recibe:

- título de la columna;
- lista de tareas;
- handlers necesarios para modificar las tareas.

Por cada tarea recibida renderiza un `TaskCard`.

### `TaskCard.jsx`

Representa una tarea individual.

Muestra:

- título;
- desarrollador asignado;
- acción disponible según el estado.

Las acciones disponibles son:

| Estado | Acción |
|---|---|
| `NEW` | Iniciar Desarrollo |
| `IN_PROGRESS` | Terminar Tarea |
| `DONE` | Eliminar |

La acción se construye mediante `if / else if` según el estado. La copia de Apheleia descarta hijos nulos, indefinidos y booleanos, y corrige la eliminación de múltiples nodos durante la reconciliación.

---

## Renderizado y estado

El punto de entrada de la aplicación se encuentra en `main.jsx`.

El renderizado se define mediante:

```js
const render = () => {
    update(root, <App />);
};
```

La función se suscribe al store:

```js
store.subscribe(render);
```

y se ejecuta inicialmente:

```js
render();
```

Esto genera el siguiente flujo:

```
store.dispatch()
      │
      ▼
   reducer
      │
      ▼
nuevo estado
      │
      ▼
store notifica
      │
      ▼
   render()
      │
      ▼
update(root, <App />)
      │
      ▼
Virtual DOM nuevo
      │
      ▼
reconciliación
      │
      ▼
DOM actualizado
```

---

## Flujo de una interacción

Por ejemplo, cuando el usuario crea una tarea:

```
Usuario
   │
   ▼
TaskForm
   │
   ▼
onCreateTask()
   │
   ▼
App.jsx
   │
   ▼
store.dispatch(CREATE_TASK(...))
   │
   ▼
taskReducer
   │
   ▼
nuevo estado
   │
   ▼
store notifica a render()
   │
   ▼
update(root, <App />)
   │
   ▼
Virtual DOM
   │
   ▼
reconciliación
   │
   ▼
DOM actualizado
```

El mismo patrón se utiliza para mover y eliminar tareas.

---

## Relación con Apheleia

Dev-Ticket no implementa su propio sistema de Virtual DOM ni su propio store.

Utiliza las funcionalidades proporcionadas por Apheleia:

```
Apheleia
├── createElement()
├── update()
├── createStore()
├── createAction()
└── reconciliación
```

Dev-Ticket utiliza esas herramientas para construir una aplicación completa:

```
Apheleia
    │
    ├── Virtual DOM
    ├── JSX
    ├── reconciliación
    └── estado global
            │
            ▼
       Dev-Ticket
            │
            ├── tareas
            ├── desarrolladores
            ├── columnas
            └── acciones
```

El objetivo del proyecto es demostrar cómo puede utilizarse Apheleia en una aplicación real de pequeña escala.

---

## Interfaz

Tablero Kanban con CSS puro, estética cyberpunk y paleta monocromática púrpura. Incluye fondo oscuro, detalles neón, tarjetas y controles con estados de foco visibles, y distribución adaptable a pantallas pequeñas. No requiere librerías de estilos.

## Tecnologías utilizadas

- JavaScript
- CSS
- JSX
- Babel
- Virtual DOM
- ES Modules
- Apheleia

---

## Objetivo del proyecto

Dev-Ticket fue desarrollado como una aplicación práctica para utilizar y comprobar las capacidades del framework Apheleia.

El proyecto permite observar cómo conceptos como:

- componentes;
- JSX;
- Virtual DOM;
- reconciliación;
- estado global;
- actions;
- reducers;

pueden combinarse para construir una interfaz interactiva sin utilizar un framework externo como React.

Apheleia proporciona la infraestructura de renderizado y estado, mientras que Dev-Ticket utiliza esa infraestructura para resolver el problema concreto de gestionar un tablero de tareas de desarrollo.

## Limitaciones

Las tareas se mantienen en memoria y se pierden al recargar la página. La aplicación utiliza una copia local de `framework.js`, no una dependencia instalada de Apheleia. No incluye backend ni persistencia.

## Autor

Victor Nunez


