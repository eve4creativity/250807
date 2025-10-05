'use client';

import { useState, useEffect } from 'react';
import { Task } from '@/types';
import { taskStore } from '@/lib/taskStore';
import { requestNotificationPermission, checkAndNotifyTodayTasks } from '@/lib/notifications';
import TaskCard from '@/components/TaskCard';
import TaskForm from '@/components/TaskForm';
import { Plus, CheckCircle, ListTodo, Calendar, Bell, BellOff } from 'lucide-react';

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [filter, setFilter] = useState<'all' | 'today' | 'upcoming' | 'completed'>('all');
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);

  useEffect(() => {
    const loadedTasks = taskStore.getTasks();
    setTasks(loadedTasks);
    checkNotificationPermission();
  }, []);

  const checkNotificationPermission = async () => {
    if ('Notification' in window) {
      setNotificationsEnabled(Notification.permission === 'granted');
    }
  };

  const handleEnableNotifications = async () => {
    const granted = await requestNotificationPermission();
    setNotificationsEnabled(granted);
    if (granted) {
      checkAndNotifyTodayTasks(tasks);
    }
  };

  const handleTaskCreated = (task: Task) => {
    taskStore.addTask(task);
    setTasks([...tasks, task]);
    if (notificationsEnabled) {
      checkAndNotifyTodayTasks([task]);
    }
  };

  const handleUpdateTask = (taskId: string, updates: Partial<Task>) => {
    taskStore.updateTask(taskId, updates);
    setTasks(tasks.map(t => t.id === taskId ? { ...t, ...updates } : t));
  };

  const handleDeleteTask = (taskId: string) => {
    if (confirm('이 태스크를 삭제하시겠습니까?')) {
      taskStore.deleteTask(taskId);
      setTasks(tasks.filter(t => t.id !== taskId));
    }
  };

  const getFilteredTasks = () => {
    const now = new Date();
    const today = now.toISOString().split('T')[0];

    switch (filter) {
      case 'today':
        return tasks.filter(task => {
          if (task.completed) return false;
          return task.subTasks.some(st => !st.completed && st.scheduledDate === today);
        });
      case 'upcoming':
        return tasks.filter(task => !task.completed && new Date(task.finalDueDate) >= now);
      case 'completed':
        return tasks.filter(task => task.completed);
      default:
        return tasks;
    }
  };

  const filteredTasks = getFilteredTasks();
  const activeTasks = tasks.filter(t => !t.completed).length;
  const completedTasks = tasks.filter(t => t.completed).length;

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <CheckCircle className="w-8 h-8 text-primary" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">AI Task Manager</h1>
                <p className="text-sm text-gray-600">WBS 기반 스마트 일정 관리</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={handleEnableNotifications}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  notificationsEnabled
                    ? 'bg-green-100 text-green-700 hover:bg-green-200'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {notificationsEnabled ? (
                  <>
                    <Bell className="w-5 h-5" />
                    <span className="hidden sm:inline">알림 ON</span>
                  </>
                ) : (
                  <>
                    <BellOff className="w-5 h-5" />
                    <span className="hidden sm:inline">알림 OFF</span>
                  </>
                )}
              </button>

              <button
                onClick={() => setShowTaskForm(true)}
                className="flex items-center space-x-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors shadow-sm"
              >
                <Plus className="w-5 h-5" />
                <span>새 태스크</span>
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4">
            <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
              <div className="flex items-center space-x-2">
                <ListTodo className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="text-xs text-blue-600 font-medium">진행 중</p>
                  <p className="text-2xl font-bold text-blue-900">{activeTasks}</p>
                </div>
              </div>
            </div>

            <div className="bg-green-50 rounded-lg p-3 border border-green-200">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <div>
                  <p className="text-xs text-green-600 font-medium">완료</p>
                  <p className="text-2xl font-bold text-green-900">{completedTasks}</p>
                </div>
              </div>
            </div>

            <div className="bg-purple-50 rounded-lg p-3 border border-purple-200 col-span-2 sm:col-span-1">
              <div className="flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-purple-600" />
                <div>
                  <p className="text-xs text-purple-600 font-medium">전체</p>
                  <p className="text-2xl font-bold text-purple-900">{tasks.length}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Filter Tabs */}
        <div className="flex space-x-2 mb-6 overflow-x-auto pb-2">
          {[
            { id: 'all', label: '전체', icon: ListTodo },
            { id: 'today', label: '오늘', icon: Calendar },
            { id: 'upcoming', label: '예정', icon: Calendar },
            { id: 'completed', label: '완료', icon: CheckCircle },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setFilter(id as any)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap ${
                filter === id
                  ? 'bg-primary text-white shadow-sm'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* Task List */}
        <div className="space-y-3">
          {filteredTasks.length === 0 ? (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
              <ListTodo className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {filter === 'all' ? '태스크가 없습니다' : '해당하는 태스크가 없습니다'}
              </h3>
              <p className="text-gray-600 mb-6">
                {filter === 'all'
                  ? 'AI가 자동으로 분석해주는 스마트 태스크를 추가해보세요!'
                  : '다른 필터를 선택해보세요.'}
              </p>
              {filter === 'all' && (
                <button
                  onClick={() => setShowTaskForm(true)}
                  className="inline-flex items-center space-x-2 bg-primary text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors"
                >
                  <Plus className="w-5 h-5" />
                  <span>첫 태스크 추가하기</span>
                </button>
              )}
            </div>
          ) : (
            filteredTasks.map(task => (
              <TaskCard
                key={task.id}
                task={task}
                onUpdate={handleUpdateTask}
                onDelete={handleDeleteTask}
              />
            ))
          )}
        </div>
      </div>

      {/* Task Form Modal */}
      {showTaskForm && (
        <TaskForm
          onTaskCreated={handleTaskCreated}
          onClose={() => setShowTaskForm(false)}
        />
      )}
    </main>
  );
}