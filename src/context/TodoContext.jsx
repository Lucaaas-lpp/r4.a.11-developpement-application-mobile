// src/context/TodoContext.jsx
import React, { createContext, useContext, useState } from 'react';
import initialData from '../data/data.json';

// 1. On crée le contexte
const TodoContext = createContext();

// 2. On crée un Hook personnalisé pour faciliter l'utilisation dans nos futurs composants
export const useTodoContext = () => {
    return useContext(TodoContext);
};

// 3. On crée le composant "Provider" qui va distribuer la donnée
export const TodoProvider = ({ children }) => {
    // On charge les données du JSON dans des "states" pour pouvoir les modifier plus tard (CRUD)
    const [tasks, setTasks] = useState(initialData.taches);
    const [folders, setFolders] = useState(initialData.dossiers);
    const [relations, setRelations] = useState(initialData.relations);

    // L'objet "value" contient tout ce qu'on veut rendre disponible à notre application
    const value = {
        tasks,
        setTasks,
        folders,
        setFolders,
        relations,
        setRelations
    };

    return (
        <TodoContext.Provider value={value}>
            {children}
        </TodoContext.Provider>
    );
};