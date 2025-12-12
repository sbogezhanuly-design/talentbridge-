'use client';

import { useEffect, useState } from 'react';
import { useAuthStore } from '@/lib/store';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import { User } from '@/types';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { User as UserIcon, Mail, Briefcase, DollarSign, CheckCircle, Phone, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ProfilePage() {
  const { user: authUser, isAuthenticated } = useAuthStore();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await api.get('/users/me');
      setUser(response.data);
    } catch (error) {
      toast.error('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  if (!mounted || loading || !user) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-dark-900">
        <Header />
        <main className="container mx-auto px-4 py-12">
          <div className="text-center flex items-center justify-center gap-2">
            <Loader2 className="animate-spin text-primary-600" size={24} />
            <span className="text-gray-600 dark:text-gray-400">Loading...</span>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-900">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-8 mb-6">
            <div className="flex items-center gap-6 mb-6">
              <div className="w-24 h-24 bg-primary-600 rounded-full flex items-center justify-center text-white text-3xl font-bold">
                {user.firstName[0]}{user.lastName[0]}
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200">
                  {user.firstName} {user.lastName}
                </h1>
                <p className="text-gray-600 dark:text-gray-400 flex items-center gap-2 mt-2">
                  <Mail size={16} />
                  {user.email}
                </p>
                <div className="flex items-center gap-4 mt-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    user.role === 'ADMIN' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200' :
                    user.role === 'CLIENT' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' :
                    'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                  }`}>
                    {user.role}
                  </span>
                  {user.isVerified && (
                    <span className="flex items-center gap-1 text-green-600 dark:text-green-400">
                      <CheckCircle size={16} />
                      Verified
                    </span>
                  )}
                </div>
              </div>
            </div>

            {user.bio && (
              <div className="mb-6">
                <h2 className="text-xl font-bold mb-2 text-gray-800 dark:text-gray-200">Bio</h2>
                <p className="text-gray-600 dark:text-gray-400">{user.bio}</p>
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-6">
              {user.hourlyRate && (
                <div className="flex items-center gap-3">
                  <DollarSign className="text-primary-600" size={24} />
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Hourly Rate</p>
                    <p className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                      ${user.hourlyRate}/hr
                    </p>
                  </div>
                </div>
              )}

              {user.githubUsername && (
                <div className="flex items-center gap-3">
                  <UserIcon className="text-primary-600" size={24} />
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">GitHub</p>
                    <a
                      href={`https://github.com/${user.githubUsername}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-lg font-semibold text-primary-600 hover:underline"
                    >
                      @{user.githubUsername}
                    </a>
                  </div>
                </div>
              )}
            </div>

            {user.userSkills && user.userSkills.length > 0 && (
              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-dark-700">
                <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-200">Skills</h2>
                <div className="flex flex-wrap gap-2">
                  {user.userSkills.map((skill) => (
                    <span
                      key={skill.id}
                      className={`px-3 py-1 rounded-full text-sm ${
                        skill.verified
                          ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                          : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                      }`}
                    >
                      {skill.skillName} ({skill.level})
                      {skill.verified && <CheckCircle className="inline ml-1" size={12} />}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

