import { useState, useEffect } from 'react';
import { taskApi } from './lib/api';
import { Task, CreateTaskDTO, FilterType } from './types/task';
import './App.css';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<FilterType>('all');

  // Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Carregar tarefas ao montar o componente
  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await taskApi.getTasks();
      setTasks(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar tarefas');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      setError('O título é obrigatório');
      return;
    }

    try {
      setSubmitting(true);
      setError(null);

      const newTaskData: CreateTaskDTO = {
        title: title.trim(),
      };

      if (description.trim()) {
        newTaskData.description = description.trim();
      }

      const newTask = await taskApi.createTask(newTaskData);
      setTasks([newTask, ...tasks]);
      setTitle('');
      setDescription('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao criar tarefa');
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleTask = async (id: string) => {
    try {
      setError(null);
      const updatedTask = await taskApi.toggleTask(id);
      setTasks(tasks.map((task) => (task.id === id ? updatedTask : task)));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao atualizar tarefa');
    }
  };

  const handleDeleteTask = async (id: string) => {
    if (!confirm('Tem certeza que deseja deletar esta tarefa?')) {
      return;
    }

    try {
      setError(null);
      await taskApi.deleteTask(id);
      setTasks(tasks.filter((task) => task.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao deletar tarefa');
    }
  };

  // Filtrar tarefas
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.isCompleted;
    if (filter === 'completed') return task.isCompleted;
    return true;
  });

  // Estatísticas
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.isCompleted).length;
  const activeTasks = totalTasks - completedTasks;

  if (loading) {
    return (
      <div className="app">
        <div className="container">
          <div className="loading">
            <div className="spinner"></div>
            <p>Carregando tarefas...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>📝 Lista de Tarefas</h1>
          <p className="subtitle">Organize suas tarefas de forma simples</p>
        </header>

        {error && (
          <div className="error-banner">
            <span>⚠️ {error}</span>
            <button onClick={() => setError(null)} className="close-btn">
              ×
            </button>
          </div>
        )}

        {/* Formulário de criação */}
        <form onSubmit={handleCreateTask} className="task-form">
          <div className="form-group">
            <input
              type="text"
              placeholder="Título da tarefa *"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={submitting}
              className="input"
            />
          </div>
          <div className="form-group">
            <input
              type="text"
              placeholder="Descrição (opcional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={submitting}
              className="input"
            />
          </div>
          <button type="submit" disabled={submitting} className="btn btn-primary">
            {submitting ? 'Criando...' : '+ Adicionar Tarefa'}
          </button>
        </form>

        {/* Estatísticas */}
        <div className="stats">
          <div className="stat-item">
            <span className="stat-number">{totalTasks}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{activeTasks}</span>
            <span className="stat-label">Abertas</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{completedTasks}</span>
            <span className="stat-label">Concluídas</span>
          </div>
        </div>

        {/* Filtros */}
        <div className="filters">
          <button
            onClick={() => setFilter('all')}
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          >
            Todas
          </button>
          <button
            onClick={() => setFilter('active')}
            className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
          >
            Abertas
          </button>
          <button
            onClick={() => setFilter('completed')}
            className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
          >
            Concluídas
          </button>
        </div>

        {/* Lista de tarefas */}
        <div className="tasks-list">
          {filteredTasks.length === 0 ? (
            <div className="empty-state">
              <p>
                {filter === 'all'
                  ? '🎉 Nenhuma tarefa ainda. Crie sua primeira!'
                  : filter === 'active'
                  ? '✨ Nenhuma tarefa aberta!'
                  : '🎯 Nenhuma tarefa concluída ainda!'}
              </p>
            </div>
          ) : (
            filteredTasks.map((task) => (
              <div key={task.id} className={`task-item ${task.isCompleted ? 'completed' : ''}`}>
                <div className="task-content">
                  <input
                    type="checkbox"
                    checked={task.isCompleted}
                    onChange={() => handleToggleTask(task.id)}
                    className="checkbox"
                  />
                  <div className="task-details">
                    <h3 className="task-title">{task.title}</h3>
                    {task.description && <p className="task-description">{task.description}</p>}
                    <span className="task-date">
                      Criada em: {new Date(task.createdAt).toLocaleDateString('pt-BR')}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => handleDeleteTask(task.id)}
                  className="btn-delete"
                  title="Deletar tarefa"
                >
                  🗑️
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
