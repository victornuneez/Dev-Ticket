import  { createElement } from '../../framework.js';
import { NEW, IN_PROGRESS, DONE } from '../constanst.js';
export const TaskCard = ({ task, onMoveTask, onDeleteTask }) => {
    let actionButton; // Sirve como contenedor temporal del boton que corresponde a cada tarea segun su estado antes de renderizar.
    if(task.status === NEW) {
        actionButton = (
            <button onClick={() => onMoveTask(task.id, IN_PROGRESS)}>
                Iniciar Desarrollo
            </button>
        );
    } else if(task.status === IN_PROGRESS) {
        actionButton = (
            <button onClick={() => onMoveTask(task.id, DONE)}>
                Terminar Tarea
            </button>
        );
    } else if(task.status === DONE) {
        actionButton = (
            <button onClick={() => onDeleteTask(task.id)}>
                Eliminar
            </button>
        );
    }

    return ( 
        <div className='task-card'>
            <h3>{task.title}</h3>
            <p>Dev: {task.developer}</p>
            {actionButton}
        </div>
    );
};

// El framework descarta los hijos null, undefined y booleanos.
