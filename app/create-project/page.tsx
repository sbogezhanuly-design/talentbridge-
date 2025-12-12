'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { useAuthStore } from '@/lib/store';
import api from '@/lib/api';
import toast from 'react-hot-toast';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

interface ProjectForm {
  title: string;
  description: string;
  budget: number;
  budgetCurrency: string;
  requiredSkills: string;
  timeline: string;
}

export default function CreateProjectPage() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const { register, handleSubmit, formState: { errors } } = useForm<ProjectForm>();
  const [loading, setLoading] = useState(false);

  if (!isAuthenticated()) {
    router.push('/login');
    return null;
  }

  const onSubmit = async (data: ProjectForm) => {
    setLoading(true);
    try {
      const skillsArray = data.requiredSkills.split(',').map(s => s.trim()).filter(s => s);
      if (skillsArray.length === 0) {
        toast.error('Please add at least one required skill');
        setLoading(false);
        return;
      }
      const projectData = {
        ...data,
        requiredSkills: skillsArray,
        budget: parseFloat(data.budget.toString()),
        status: 'OPEN',
      };
      const response = await api.post('/projects', projectData);
      toast.success('Project created successfully!');
      router.push(`/projects/${response.data.id}`);
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 
                          error.message || 
                          'Failed to create project. Please check if backend is running.';
      toast.error(errorMessage);
      console.error('Create project error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-900">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-4xl font-bold mb-8 text-gray-800 dark:text-gray-200">Create New Project</h1>
          <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                  Project Title *
                </label>
                <input
                  {...register('title', { required: 'Title is required' })}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-dark-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-dark-700 dark:text-white"
                />
                {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                  Description *
                </label>
                <textarea
                  {...register('description', { required: 'Description is required' })}
                  rows={6}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-dark-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-dark-700 dark:text-white"
                />
                {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>}
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                    Budget *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    {...register('budget', { required: 'Budget is required', min: 0 })}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-dark-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-dark-700 dark:text-white"
                  />
                  {errors.budget && <p className="text-red-500 text-sm mt-1">{errors.budget.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                    Currency *
                  </label>
                  <select
                    {...register('budgetCurrency', { required: 'Currency is required' })}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-dark-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-dark-700 dark:text-white"
                  >
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                    <option value="GBP">GBP</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                  Required Skills (comma-separated) *
                </label>
                <input
                  {...register('requiredSkills', { required: 'Skills are required' })}
                  placeholder="React, TypeScript, Node.js"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-dark-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-dark-700 dark:text-white"
                />
                {errors.requiredSkills && <p className="text-red-500 text-sm mt-1">{errors.requiredSkills.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                  Timeline
                </label>
                <input
                  {...register('timeline')}
                  placeholder="e.g., 2 weeks, 1 month"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-dark-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-dark-700 dark:text-white"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition disabled:opacity-50"
              >
                {loading ? 'Creating...' : 'Create Project'}
              </button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

