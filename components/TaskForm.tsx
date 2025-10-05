'use client';

import { useState } from 'react';
import { Loader2, Sparkles } from 'lucide-react';
import { Task, SubTask } from '@/types';

interface TaskFormProps {
  onTaskCreated: (task: Task) => void;
  onClose: () => void;
}

export default function TaskForm({ onTaskCreated, onClose }: TaskFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [finalDueDate, setFinalDueDate] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [useAI, setUseAI] = useState(true);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      let subTasks: SubTask[] = [];

      if (useAI && title && finalDueDate) {
        const response = await fetch('/api/breakdown-task', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ title, description, finalDueDate }),
        });

        if (response.ok) {
          const data = await response.json();
          subTasks = data.subTasks.map((st: any, index: number) => ({
            ...st,
            id: `${Date.now()}-${index}`,
            completed: false,
          }));
        }
      }

      const newTask: Task = {
        id: Date.now().toString(),
        title,
        description,
        finalDueDate,
        createdAt: new Date().toISOString(),
        completed: false,
        isBreakdownGenerated: useAI && subTasks.length > 0,
        subTasks,
      };

      onTaskCreated(newTask);
      onClose();
    } catch (error) {
      console.error('Error creating task:', error);
      alert('태스크 생성 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">새 태스크 추가</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
            >
              ×
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                태스크 제목 *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                placeholder="예: 웹사이트 리뉴얼 프로젝트"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                상세 설명
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                rows={4}
                placeholder="프로젝트에 대한 상세한 설명을 입력하세요..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                최종 마감일 *
              </label>
              <input
                type="date"
                value={finalDueDate}
                onChange={(e) => setFinalDueDate(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                required
                min={new Date().toISOString().split('T')[0]}
              />
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-4 rounded-lg border border-purple-200">
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={useAI}
                  onChange={(e) => setUseAI(e.target.checked)}
                  className="w-5 h-5 text-purple-600 rounded focus:ring-2 focus:ring-purple-500"
                />
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-5 h-5 text-purple-600" />
                  <span className="font-medium text-gray-900">
                    AI로 WBS 자동 분석 및 일정 생성
                  </span>
                </div>
              </label>
              <p className="mt-2 text-sm text-gray-600 ml-8">
                복잡한 태스크를 AI가 분석하여 실행 가능한 작은 단계로 나누고 일정을 자동으로 배분합니다.
              </p>
            </div>

            <div className="flex space-x-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                disabled={isLoading}
              >
                취소
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center space-x-2 disabled:opacity-50"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>생성 중...</span>
                  </>
                ) : (
                  <span>태스크 추가</span>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}