import React, { useState } from 'react';
import { Task, TaskStatus } from '../types';
import { CheckCircle2, Circle, Clock, Plus, Trash2 } from 'lucide-react';

interface TaskBoardProps {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
}

export const TaskBoard: React.FC<TaskBoardProps> = ({ tasks, setTasks }) => {
  const [newTaskTitle, setNewTaskTitle] = useState('');

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const newTask: Task = {
      id: Date.now().toString(),
      title: newTaskTitle,
      status: TaskStatus.TODO,
      createdAt: Date.now(),
    };

    setTasks((prev) => [...prev, newTask]);
    setNewTaskTitle('');
  };

  const toggleStatus = (taskId: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== taskId) return t;
        // Cycle: TODO -> IN_PROGRESS -> DONE -> TODO
        if (t.status === TaskStatus.TODO) return { ...t, status: TaskStatus.IN_PROGRESS };
        if (t.status === TaskStatus.IN_PROGRESS) return { ...t, status: TaskStatus.DONE };
        return { ...t, status: TaskStatus.TODO };
      })
    );
  };

  const deleteTask = (taskId: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
  };

  const getStatusColor = (status: TaskStatus) => {
    switch (status) {
      case TaskStatus.DONE:
        return 'bg-green-100 text-green-700 border-green-200 decoration-green-500 line-through opacity-60';
      case TaskStatus.IN_PROGRESS:
        return 'bg-[#FFFDF6] border-[#FFD768] text-slate-800 shadow-sm border-l-4';
      default:
        return 'bg-white border-slate-100 text-slate-600 hover:border-slate-200';
    }
  };

  const getIcon = (status: TaskStatus) => {
    switch (status) {
      case TaskStatus.DONE:
        return <CheckCircle2 className="w-6 h-6 text-green-500" />;
      case TaskStatus.IN_PROGRESS:
        return <Clock className="w-6 h-6 text-[#FFD768] animate-pulse" />;
      default:
        return <Circle className="w-6 h-6 text-slate-300" />;
    }
  };

  return (
    <div className="w-full bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col h-full border-b-4 border-slate-200 relative">
       {/* Notebook binding holes visual effect */}
      <div className="absolute left-4 top-0 bottom-0 w-8 flex flex-col justify-evenly py-4 pointer-events-none z-10">
        {[...Array(8)].map((_, i) => (
           <div key={i} className="w-4 h-4 rounded-full bg-slate-100 shadow-inner border border-slate-200"></div>
        ))}
      </div>
      
      {/* Header */}
      <div className="p-8 pb-4 pl-16 border-b border-slate-100 bg-slate-50/50">
        <h2 className="text-2xl font-bold text-slate-800">Mission List</h2>
        <p className="text-sm text-slate-500">Plan your day, earn your pay.</p>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto p-6 pl-16 space-y-3">
        {tasks.length === 0 && (
            <div className="text-center py-10 text-slate-400 italic">
                No missions yet. Add one below to start earning!
            </div>
        )}
        {tasks.map((task) => (
          <div
            key={task.id}
            onClick={() => toggleStatus(task.id)}
            className={`
              relative group flex items-center p-4 rounded-xl border-2 cursor-pointer transition-all duration-200
              hover:scale-[1.01] active:scale-[0.99]
              ${getStatusColor(task.status)}
            `}
          >
            <div className="mr-4">
                {getIcon(task.status)}
            </div>
            <span className="flex-1 font-medium text-lg">{task.title}</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                deleteTask(task.id);
              }}
              className="opacity-0 group-hover:opacity-100 p-2 text-slate-300 hover:text-red-400 transition-opacity"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="p-6 pl-16 bg-slate-50 border-t border-slate-100">
        <form onSubmit={addTask} className="flex gap-3">
          <input
            type="text"
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            placeholder="What's the next mission?"
            className="flex-1 px-5 py-4 rounded-2xl border-2 border-slate-200 focus:outline-none focus:border-[#FFD768] focus:ring-4 focus:ring-[#FFD768]/20 transition-all bg-white text-lg placeholder:text-slate-400"
          />
          <button
            type="submit"
            disabled={!newTaskTitle.trim()}
            className="bg-[#FFD768] hover:bg-[#ffcf4d] text-slate-900 rounded-2xl p-4 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_4px_0_rgb(230,180,50)] active:shadow-none active:translate-y-1"
          >
            <Plus className="w-6 h-6" />
          </button>
        </form>
      </div>
    </div>
  );
};