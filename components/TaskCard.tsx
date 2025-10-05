'use client';

import { useState } from 'react';
import { Task, SubTask } from '@/types';
import { ChevronDown, ChevronRight, Calendar, CheckCircle2, Circle, Trash2, Sparkles } from 'lucide-react';
import { format } from 'date-fns';

interface TaskCardProps {
  task: Task;
  onUpdate: (taskId: string, updates: Partial<Task>) => void;
  onDelete: (taskId: string) => void;
}

export default function TaskCard({ task, onUpdate, onDelete }: TaskCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleToggleComplete = () => {
    onUpdate(task.id, { completed: !task.completed });
  };

  const handleToggleSubTask = (subTaskId: string) => {
    const updatedSubTasks = task.subTasks.map(st =>
      st.id === subTaskId ? { ...st, completed: !st.completed } : st
    );
    onUpdate(task.id, { subTasks: updatedSubTasks });
  };

  const completedSubTasks = task.subTasks.filter(st => st.completed).length;
  const totalSubTasks = task.subTasks.length;
  const progress = totalSubTasks > 0 ? (completedSubTasks / totalSubTasks) * 100 : 0;

  const isOverdue = new Date(task.finalDueDate) < new Date() && !task.completed;

  return (
    <div className={`bg-white rounded-lg shadow-sm border ${isOverdue ? 'border-red-300' : 'border-gray-200'} hover:shadow-md transition-shadow`}>
      <div className="p-4">
        <div className="flex items-start space-x-3">
          <button
            onClick={handleToggleComplete}
            className="mt-1 flex-shrink-0"
          >
            {task.completed ? (
              <CheckCircle2 className="w-6 h-6 text-green-600" />
            ) : (
              <Circle className="w-6 h-6 text-gray-400 hover:text-gray-600" />
            )}
          </button>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className={`text-lg font-semibold ${task.completed ? 'line-through text-gray-400' : 'text-gray-900'}`}>
                  {task.title}
                  {task.isBreakdownGenerated && (
                    <Sparkles className="inline-block w-4 h-4 ml-2 text-purple-500" />
                  )}
                </h3>
                {task.description && (
                  <p className="text-sm text-gray-600 mt-1">{task.description}</p>
                )}
              </div>

              <button
                onClick={() => onDelete(task.id)}
                className="ml-2 text-gray-400 hover:text-red-600 transition-colors"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center space-x-4 mt-3 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <Calendar className="w-4 h-4" />
                <span className={isOverdue ? 'text-red-600 font-medium' : ''}>
                  {format(new Date(task.finalDueDate), 'M월 d일 (E)')}
                </span>
              </div>
              
              {totalSubTasks > 0 && (
                <div className="flex items-center space-x-2">
                  <span className="text-gray-500">
                    {completedSubTasks}/{totalSubTasks} 완료
                  </span>
                </div>
              )}
            </div>

            {totalSubTasks > 0 && (
              <div className="mt-3">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-green-600 h-2 rounded-full transition-all"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

            {totalSubTasks > 0 && (
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="flex items-center space-x-1 mt-3 text-sm text-primary hover:text-red-700 font-medium"
              >
                {isExpanded ? (
                  <ChevronDown className="w-4 h-4" />
                ) : (
                  <ChevronRight className="w-4 h-4" />
                )}
                <span>{isExpanded ? '세부 단계 숨기기' : '세부 단계 보기'}</span>
              </button>
            )}
          </div>
        </div>

        {isExpanded && totalSubTasks > 0 && (
          <div className="mt-4 ml-9 space-y-2 border-l-2 border-gray-200 pl-4">
            {task.subTasks
              .sort((a, b) => a.order - b.order)
              .map((subTask) => (
                <SubTaskItem
                  key={subTask.id}
                  subTask={subTask}
                  onToggle={() => handleToggleSubTask(subTask.id)}
                />
              ))}
          </div>
        )}
      </div>
    </div>
  );
}

interface SubTaskItemProps {
  subTask: SubTask;
  onToggle: () => void;
}

function SubTaskItem({ subTask, onToggle }: SubTaskItemProps) {
  const isToday = new Date(subTask.scheduledDate).toDateString() === new Date().toDateString();
  const isPast = new Date(subTask.scheduledDate) < new Date() && !subTask.completed;

  return (
    <div className={`p-3 rounded-lg ${isToday ? 'bg-blue-50 border border-blue-200' : 'bg-gray-50'}`}>
      <div className="flex items-start space-x-3">
        <button onClick={onToggle} className="flex-shrink-0 mt-0.5">
          {subTask.completed ? (
            <CheckCircle2 className="w-5 h-5 text-green-600" />
          ) : (
            <Circle className="w-5 h-5 text-gray-400 hover:text-gray-600" />
          )}
        </button>

        <div className="flex-1 min-w-0">
          <h4 className={`text-sm font-medium ${subTask.completed ? 'line-through text-gray-400' : 'text-gray-900'}`}>
            {subTask.title}
          </h4>
          {subTask.description && (
            <p className="text-xs text-gray-600 mt-1">{subTask.description}</p>
          )}
          <div className={`text-xs mt-2 flex items-center space-x-1 ${isPast ? 'text-red-600 font-medium' : isToday ? 'text-blue-600 font-medium' : 'text-gray-500'}`}>
            <Calendar className="w-3 h-3" />
            <span>
              {isToday ? '오늘' : format(new Date(subTask.scheduledDate), 'M월 d일 (E)')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}