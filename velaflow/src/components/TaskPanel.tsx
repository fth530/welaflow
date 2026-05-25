import { useState, useRef } from 'react';
import { X, Plus, Check, Trash2, Play } from 'lucide-react';
import type { Task } from '../types';
import { useT } from '../i18n';

interface TaskPanelProps {
  onClose: () => void;
  tasks: Task[];
  activeTaskId: string | null;
  ringColor: string;
  onAddTask: (text: string, goal: number) => string;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onSetActive: (id: string | null) => void;
}

export function TaskPanel({ onClose, tasks, activeTaskId, ringColor, onAddTask, onToggleTask, onDeleteTask, onSetActive }: TaskPanelProps) {
  const { t } = useT();
  const [newText, setNewText] = useState('');
  const [newGoal, setNewGoal] = useState(4);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleAdd = () => {
    if (!newText.trim()) return;
    const id = onAddTask(newText, newGoal);
    onSetActive(id);
    setNewText('');
    setNewGoal(4);
    inputRef.current?.focus();
  };

  const pending = tasks.filter(t => !t.completed);
  const done = tasks.filter(t => t.completed);

  return (
    <div className="absolute inset-0 z-50 flex items-end" onClick={onClose}>
      <div
        className="w-full bg-[#07070f]/98 backdrop-blur-3xl rounded-t-[32px] border-t border-white/[0.08] shadow-[0_-20px_60px_rgba(0,0,0,0.9)] pb-10 max-h-[75%] flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        <div className="w-10 h-1 bg-white/20 rounded-full mx-auto mt-4 shrink-0" />

        <div className="px-6 pt-4 shrink-0">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white text-lg font-semibold tracking-wide">{t('tasks')}</h2>
            <button onClick={onClose} className="p-2 rounded-full hover:bg-white/10 text-white/50 transition-all">
              <X size={20} />
            </button>
          </div>

          {/* Add task */}
          <div className="flex gap-2 mb-4">
            <input
              ref={inputRef}
              value={newText}
              onChange={e => setNewText(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleAdd()}
              placeholder={t('new_task')}
              className="flex-1 bg-white/[0.06] border border-white/[0.1] rounded-2xl px-4 py-3 text-white text-sm placeholder-white/30 outline-none focus:border-white/30 transition-all"
            />
            <select
              value={newGoal}
              onChange={e => setNewGoal(Number(e.target.value))}
              className="bg-white/[0.06] border border-white/[0.1] rounded-2xl px-3 py-3 text-white/70 text-sm outline-none"
            >
              {[1, 2, 3, 4, 6, 8].map(n => <option key={n} value={n}>{n}🍅</option>)}
            </select>
            <button
              onClick={handleAdd}
              disabled={!newText.trim()}
              className="p-3 rounded-2xl transition-all disabled:opacity-30"
              style={{ background: newText.trim() ? ringColor + '33' : undefined, border: `1px solid ${ringColor}44` }}
            >
              <Plus size={20} className="text-white" />
            </button>
          </div>
        </div>

        {/* Task list */}
        <div className="overflow-y-auto px-6 flex-1">
          {pending.length === 0 && done.length === 0 && (
            <p className="text-white/25 text-sm text-center py-8">{t('no_tasks')}</p>
          )}

          {pending.map(task => (
            <TaskRow
              key={task.id}
              task={task}
              isActive={task.id === activeTaskId}
              ringColor={ringColor}
              onToggle={() => onToggleTask(task.id)}
              onDelete={() => { onDeleteTask(task.id); if (task.id === activeTaskId) onSetActive(null); }}
              onSetActive={() => onSetActive(task.id === activeTaskId ? null : task.id)}
            />
          ))}

          {done.length > 0 && (
            <>
              <p className="text-white/25 text-[11px] uppercase tracking-widest mt-4 mb-2">{t('completed')}</p>
              {done.map(task => (
                <TaskRow
                  key={task.id}
                  task={task}
                  isActive={false}
                  ringColor={ringColor}
                  onToggle={() => onToggleTask(task.id)}
                  onDelete={() => onDeleteTask(task.id)}
                  onSetActive={() => {}}
                />
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function TaskRow({ task, isActive, ringColor, onToggle, onDelete, onSetActive }: {
  task: Task; isActive: boolean; ringColor: string;
  onToggle: () => void; onDelete: () => void; onSetActive: () => void;
}) {

  return (
    <div
      className={`flex items-center gap-3 py-3 px-3 rounded-2xl mb-1.5 transition-all ${isActive ? 'bg-white/[0.07] border border-white/[0.1]' : 'hover:bg-white/[0.04]'}`}
      style={isActive ? { borderColor: ringColor + '44' } : {}}
    >
      <button onClick={onToggle} className="shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all"
        style={{ borderColor: task.completed ? ringColor : 'rgba(255,255,255,0.2)', background: task.completed ? ringColor + '33' : 'transparent' }}>
        {task.completed && <Check size={12} className="text-white" />}
      </button>

      <div className="flex-1 min-w-0">
        <p className={`text-sm truncate ${task.completed ? 'line-through text-white/30' : 'text-white/85'}`}>{task.text}</p>
        <div className="flex items-center gap-1 mt-1">
          {Array.from({ length: task.pomodoroGoal }).map((_, i) => (
            <div key={i} className="w-2 h-2 rounded-full transition-all"
              style={{ background: i < task.pomodorosDone ? ringColor : 'rgba(255,255,255,0.15)' }} />
          ))}
          <span className="text-[10px] text-white/30 ml-1">{task.pomodorosDone}/{task.pomodoroGoal}</span>
        </div>
      </div>

      {!task.completed && (
        <button onClick={onSetActive} className="shrink-0 p-1.5 rounded-lg transition-all hover:bg-white/10"
          style={{ color: isActive ? ringColor : 'rgba(255,255,255,0.25)' }}>
          <Play size={14} fill={isActive ? ringColor : 'none'} />
        </button>
      )}

      <button onClick={onDelete} className="shrink-0 p-1.5 rounded-lg text-white/20 hover:text-red-400 hover:bg-white/10 transition-all">
        <Trash2 size={14} />
      </button>
    </div>
  );
}
