'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import api from '@/lib/api';
import { User } from '@/types';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Mail, Phone, Github, Linkedin, Globe, CheckCircle, Star, DollarSign, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function DeveloperProfilePage() {
  const params = useParams();
  const [developer, setDeveloper] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (params.id) {
      fetchDeveloper();
    }
  }, [params.id]);

  const fetchDeveloper = async () => {
    try {
      const response = await api.get(`/users/${params.id}`);
      setDeveloper(response.data);
    } catch (error) {
      console.error('Failed to fetch developer:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!mounted || loading) {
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

  if (!developer) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-dark-900">
        <Header />
        <main className="container mx-auto px-4 py-12">
          <div className="text-center">Developer not found</div>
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
                {developer.firstName[0]}{developer.lastName[0]}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200">
                    {developer.firstName} {developer.lastName}
                  </h1>
                  {developer.isVerified && (
                    <span className="flex items-center gap-1 text-green-600 dark:text-green-400">
                      <CheckCircle size={20} />
                      Verified
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-4 text-gray-600 dark:text-gray-400">
                  <div className="flex items-center gap-2">
                    <Mail size={16} />
                    <span>{developer.email}</span>
                  </div>
                  {developer.phoneNumber && (
                    <div className="flex items-center gap-2">
                      <Phone size={16} />
                      <span>{developer.phoneNumber}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {developer.bio && (
              <div className="mb-6">
                <h2 className="text-xl font-bold mb-2 text-gray-800 dark:text-gray-200">About</h2>
                <p className="text-gray-600 dark:text-gray-400">{developer.bio}</p>
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              {developer.hourlyRate && (
                <div className="flex items-center gap-3">
                  <DollarSign className="text-primary-600" size={24} />
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Hourly Rate</p>
                    <p className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                      ${developer.hourlyRate}/hr
                    </p>
                  </div>
                </div>
              )}

              {developer.githubUsername && (
                <div className="flex items-center gap-3">
                  <Github className="text-primary-600" size={24} />
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">GitHub</p>
                    <a
                      href={`https://github.com/${developer.githubUsername}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-lg font-semibold text-primary-600 hover:underline"
                    >
                      @{developer.githubUsername}
                    </a>
                  </div>
                </div>
              )}

              {developer.linkedinUrl && (
                <div className="flex items-center gap-3">
                  <Linkedin className="text-primary-600" size={24} />
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">LinkedIn</p>
                    <a
                      href={developer.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-lg font-semibold text-primary-600 hover:underline"
                    >
                      View Profile
                    </a>
                  </div>
                </div>
              )}

              {developer.portfolioUrl && (
                <div className="flex items-center gap-3">
                  <Globe className="text-primary-600" size={24} />
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Portfolio</p>
                    <a
                      href={developer.portfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-lg font-semibold text-primary-600 hover:underline"
                    >
                      Visit Portfolio
                    </a>
                  </div>
                </div>
              )}
            </div>

            {developer.userSkills && developer.userSkills.length > 0 && (
              <div className="mb-6 pt-6 border-t border-gray-200 dark:border-dark-700">
                <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-200">Skills</h2>
                <div className="flex flex-wrap gap-2">
                  {developer.userSkills.map((skill) => (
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

            <div className="pt-6 border-t border-gray-200 dark:border-dark-700">
              <Link
                href="/create-project"
                className="inline-block px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition"
              >
                Hire This Developer
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

