"use client";
import React, { useState, useEffect } from 'react';
import { Trash2, CheckCircle, Plus, Users, ClipboardList, UserPlus } from 'lucide-react';

export default function GroupedTodoApp() {
  const [todos, setTodos] = useState([]);
  const [taskInput, setTaskInput] = useState('');
  const [nameInput, setNameInput] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('grouped-todos');
    if (saved) setTodos(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('grouped-todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (e) => {
    e.preventDefault();
    if (!taskInput.trim() || !nameInput.trim()) return;
    
    const newTodo = {
      id: Date.now(),
      text: taskInput,
      assignedTo: nameInput.trim(),
      completed: false 
    };

    setTodos([...todos, newTodo]);
    setTaskInput('');
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  // Logic: Tasks ko naam ke hisaab se group karna
  const groupedTodos = todos.reduce((acc, todo) => {
    if (!acc[todo.assignedTo]) acc[todo.assignedTo] = [];
    acc[todo.assignedTo].push(todo);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 p-6 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <header className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6 bg-slate-800/50 p-6 rounded-3xl border border-slate-700">
          <div>
            <h1 className="text-3xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Team Workspace
            </h1>
            <p className="text-slate-400 text-sm mt-1">Organize tasks by team members</p>
          </div>

          <form onSubmit={addTodo} className="flex flex-wrap gap-3">
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="Member Name"
              className="bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-cyan-500 transition-all w-full md:w-40"
            />
            <input
              type="text"
              value={taskInput}
              onChange={(e) => setTaskInput(e.target.value)}
              placeholder="What's the task?"
              className="bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-cyan-500 transition-all flex-1"
            />
            <button type="submit" className="bg-cyan-600 hover:bg-cyan-500 text-white px-6 py-2 rounded-xl font-bold transition-all flex items-center gap-2 shadow-lg shadow-cyan-900/20">
              <Plus size={20} /> Assign
            </button>
          </form>
        </header>

        {/* Dynamic Columns Grid */}
        {Object.keys(groupedTodos).length === 0 ? (
          <div className="text-center py-20 bg-slate-800/20 rounded-3xl border-2 border-dashed border-slate-700">
            <ClipboardList className="mx-auto w-12 h-12 text-slate-600 mb-4" />
            <p className="text-slate-500">No assignments yet. Start by adding a member and a task!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(groupedTodos).map(([name, memberTasks]) => (
              <div key={name} className="bg-slate-800/40 border border-slate-700/50 rounded-2xl overflow-hidden flex flex-col">
                
                {/* Member Header */}
                <div className="bg-slate-700/30 p-4 border-b border-slate-700 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-[12px] font-bold">
                      {name.charAt(0).toUpperCase()}
                    </div>
                    <h3 className="font-semibold text-slate-100">{name}</h3>
                  </div>
                  <span className="text-[10px] bg-slate-900 px-2 py-1 rounded-full text-slate-400 font-mono">
                    {memberTasks.length} TASKS
                  </span>
                </div>

                {/* Member Task List */}
                <div className="p-4 space-y-3 flex-1">
                  {memberTasks.map((todo) => (
                    <div 
                      key={todo.id} 
                      className="group flex items-center justify-between bg-slate-900/50 p-3 rounded-xl border border-slate-700/30 hover:border-cyan-500/50 transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <button onClick={() => toggleTodo(todo.id)}>
                          <CheckCircle className={`w-5 h-5 ${todo.completed ? 'text-cyan-400 fill-cyan-400/10' : 'text-slate-600'}`} />
                        </button>
                        <span className={`text-sm ${todo.completed ? 'line-through text-slate-500' : 'text-slate-300'}`}>
                          {todo.text}
                        </span>
                      </div>
                      <button 
                        onClick={() => deleteTodo(todo.id)}
                        className="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-red-400 transition-all"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      {/* Footer Branding */}
      <footer className="text-center mt-12 pb-6">
        <p className="text-slate-500 text-sm font-medium tracking-wide uppercase">
          Made by <span className="text-cyan-500">Dipendra Dhami</span>
        </p>
      </footer>
    </div>
  );
}