// src/components/List/List.jsx
import React from 'react';
import { useTodoContext } from '../../context/TodoContext';
import Task from '../Task/Task'; // <-- Changement ici
import { ETAT_TERMINE } from '../../data/enums';

const List = () => {
    const { tasks } = useTodoContext();

    // 1. FILTER : On ne garde que celles qui ne sont pas terminées
    const activeTasks = tasks.filter(task => !ETAT_TERMINE.includes(task.etat));

    // 2. SORT : On les trie par date d'échéance décroissante
    const sortedTasks = activeTasks.sort((a, b) => {
        return new Date(b.date_echeance) - new Date(a.date_echeance);
    });

    return (
        <div className="task-list">
            {/* 3. MAP : On transforme chaque objet tâche en composant <Task /> */}
            {sortedTasks.length > 0 ? (
                sortedTasks.map(task => (
                    <Task key={task.id} task={task} /> // <-- Changement ici
                ))
            ) : (
                <p>Aucune tâche en cours pour le moment !</p>
            )}
        </div>
    );
};

export default List;