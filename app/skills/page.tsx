'use client';

import { useEffect, useState } from 'react';
import { useAuthStore } from '@/lib/store';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import { SkillVerification } from '@/types';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { CheckCircle, Clock, XCircle, Code, FileText } from 'lucide-react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

interface VerificationForm {
  skillName: string;
  type: 'CODE_REVIEW' | 'TECHNICAL_TEST' | 'PORTFOLIO_REVIEW' | 'CERTIFICATION';
  codeSample?: string;
  portfolioLink?: string;
}

export default function SkillsPage() {
  const { user, isAuthenticated } = useAuthStore();
  const router = useRouter();
  const [verifications, setVerifications] = useState<SkillVerification[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm<VerificationForm>();

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }
    fetchVerifications();
  }, []);

  const fetchVerifications = async () => {
    try {
      const response = await api.get('/skills/verifications');
      setVerifications(response.data.data || []);
    } catch (error) {
      console.error('Failed to fetch verifications:', error);
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data: VerificationForm) => {
    try {
      await api.post('/skills/verifications', data);
      toast.success('Verification request submitted!');
      reset();
      setShowForm(false);
      fetchVerifications();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to submit verification');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'APPROVED':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'REJECTED':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'IN_REVIEW':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      default:
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'APPROVED':
        return <CheckCircle size={20} />;
      case 'REJECTED':
        return <XCircle size={20} />;
      case 'IN_REVIEW':
        return <Clock size={20} />;
      default:
        return <Clock size={20} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-900">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-200">Skill Verifications</h1>
            <button
              onClick={() => setShowForm(!showForm)}
              className="px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition"
            >
              {showForm ? 'Cancel' : 'Request Verification'}
            </button>
          </div>

          {showForm && (
            <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-8 mb-8">
              <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-200">Request Skill Verification</h2>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                    Skill Name *
                  </label>
                  <input
                    {...register('skillName', { required: 'Skill name is required' })}
                    placeholder="e.g., React, Python, Node.js"
                    className="w-full px-4 py-2 border border-gray-300 dark:border-dark-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-dark-700 dark:text-white"
                  />
                  {errors.skillName && <p className="text-red-500 text-sm mt-1">{errors.skillName.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                    Verification Type *
                  </label>
                  <select
                    {...register('type', { required: 'Type is required' })}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-dark-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-dark-700 dark:text-white"
                  >
                    <option value="CODE_REVIEW">Code Review</option>
                    <option value="TECHNICAL_TEST">Technical Test</option>
                    <option value="PORTFOLIO_REVIEW">Portfolio Review</option>
                    <option value="CERTIFICATION">Certification</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                    Code Sample (for Code Review)
                  </label>
                  <textarea
                    rows={6}
                    {...register('codeSample')}
                    placeholder="Paste your code sample here..."
                    className="w-full px-4 py-2 border border-gray-300 dark:border-dark-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-dark-700 dark:text-white font-mono text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                    Portfolio Link (for Portfolio Review)
                  </label>
                  <input
                    type="url"
                    {...register('portfolioLink')}
                    placeholder="https://your-portfolio.com"
                    className="w-full px-4 py-2 border border-gray-300 dark:border-dark-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-dark-700 dark:text-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition"
                >
                  Submit Verification Request
                </button>
              </form>
            </div>
          )}

          {loading ? (
            <div className="text-center py-12">Loading verifications...</div>
          ) : verifications.length === 0 ? (
            <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-8 text-center">
              <Code className="mx-auto mb-4 text-gray-400" size={48} />
              <p className="text-gray-600 dark:text-gray-400">No verification requests yet</p>
              <button
                onClick={() => setShowForm(true)}
                className="mt-4 px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition"
              >
                Request Your First Verification
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {verifications.map((verification) => (
                <div
                  key={verification.id}
                  className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-6"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200">
                        {verification.skillName}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {verification.type.replace('_', ' ')}
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-2 ${getStatusColor(verification.status)}`}>
                      {getStatusIcon(verification.status)}
                      {verification.status.replace('_', ' ')}
                    </span>
                  </div>

                  {verification.reviewerNotes && (
                    <div className="mt-4 p-4 bg-gray-50 dark:bg-dark-700 rounded-lg">
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        <strong>Reviewer Notes:</strong> {verification.reviewerNotes}
                      </p>
                    </div>
                  )}

                  {verification.aiAnalysis && (
                    <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        <strong>AI Analysis:</strong> Available
                      </p>
                    </div>
                  )}

                  <p className="text-xs text-gray-500 dark:text-gray-500 mt-4">
                    Submitted: {new Date(verification.submittedAt).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

