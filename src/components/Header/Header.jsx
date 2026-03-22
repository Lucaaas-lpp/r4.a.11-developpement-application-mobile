// src/components/Header/Header.jsx
import React from 'react';
import { useTodoContext } from '../../context/TodoContext';
import { ETAT_TERMINE } from '../../data/enums';
import './Header.css';

const Header = () => {
    // 1. On récupère UNIQUEMENT les tâches depuis notre Context global
    const { tasks } = useTodoContext();

    // 2. Logique métier : Calcul des compteurs
    const totalTasks = tasks.length;
    
    // On utilise FILTER pour garder uniquement les tâches dont l'état n'est PAS dans le tableau ETAT_TERMINE
    const activeTasksCount = tasks.filter(task => !ETAT_TERMINE.includes(task.etat)).length;

    return (
        <header className="app-header">
            <div className="header-title">
                <h1>ToDo List</h1>
            </div>
            <div className="header-stats">
                <span className="stat-badge">Total : {totalTasks}</span>
                <span className="stat-badge active">À faire : {activeTasksCount}</span>
            </div>
        </header>
    );
};

export default Header;