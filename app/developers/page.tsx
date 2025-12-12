'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import api from '@/lib/api';
import { User } from '@/types';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Search, Filter, Star, CheckCircle, Mail, Phone, MapPin } from 'lucide-react';

export default function DevelopersPage() {
  const [developers, setDevelopers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [skillFilter, setSkillFilter] = useState('');

  useEffect(() => {
    fetchDevelopers();
  }, [skillFilter]);

  const fetchDevelopers = async () => {
    try {
      setLoading(true);
      const params: any = { role: 'FREELANCER', take: 50 };
      if (skillFilter) {
        // Note: This would need backend support for skill filtering
      }
      const response = await api.get('/users', { params });
      setDevelopers(response.data.data || []);
    } catch (error) {
      console.error('Failed to fetch developers:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredDevelopers = developers.filter((dev) => {
    const matchesSearch = 
      !search ||
      dev.firstName.toLowerCase().includes(search.toLowerCase()) ||
      dev.lastName.toLowerCase().includes(search.toLowerCase()) ||
      dev.email.toLowerCase().includes(search.toLowerCase()) ||
      dev.bio?.toLowerCase().includes(search.toLowerCase());
    
    const matchesSkill = 
      !skillFilter ||
      dev.userSkills?.some(skill => 
        skill.skillName.toLowerCase().includes(skillFilter.toLowerCase())
      );
    
    return matchesSearch && matchesSkill;
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-900">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4 text-gray-800 dark:text-gray-200">Find Developers</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Discover talented freelancers and developers for your projects
          </p>
          
          <div className="flex gap-4 flex-wrap">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search developers by name, email, or skills..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-dark-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-dark-800 dark:text-white"
                />
              </div>
            </div>
            <div className="min-w-[200px]">
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Filter by skill..."
                  value={skillFilter}
                  onChange={(e) => setSkillFilter(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-dark-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-dark-800 dark:text-white"
                />
              </div>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">Loading developers...</div>
        ) : filteredDevelopers.length === 0 ? (
          <div className="text-center py-12 text-gray-600 dark:text-gray-400">No developers found</div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDevelopers.map((developer) => (
              <div
                key={developer.id}
                className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
                    {developer.firstName[0]}{developer.lastName[0]}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200">
                        {developer.firstName} {developer.lastName}
                      </h3>
                      {developer.isVerified && (
                        <CheckCircle className="text-green-500" size={20} />
                      )}
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-1">
                      <Mail size={14} />
                      {developer.email}
                    </p>
                    {developer.phoneNumber && (
                      <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-1 mt-1">
                        <Phone size={14} />
                        {developer.phoneNumber}
                      </p>
                    )}
                  </div>
                </div>

                {developer.bio && (
                  <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">{developer.bio}</p>
                )}

                {developer.userSkills && developer.userSkills.length > 0 && (
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                      {developer.userSkills.slice(0, 4).map((skill) => (
                        <span
                          key={skill.id}
                          className={`px-2 py-1 rounded text-xs ${
                            skill.verified
                              ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                              : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                          }`}
                        >
                          {skill.skillName}
                          {skill.verified && <CheckCircle className="inline ml-1" size={10} />}
                        </span>
                      ))}
                      {developer.userSkills.length > 4 && (
                        <span className="px-2 py-1 text-gray-500 text-xs">
                          +{developer.userSkills.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-dark-700">
                  {developer.hourlyRate && (
                    <div className="text-lg font-bold text-primary-600 dark:text-primary-400">
                      ${developer.hourlyRate}/hr
                    </div>
                  )}
                  <Link
                    href={`/profile/${developer.id}`}
                    className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition text-sm font-semibold"
                  >
                    View Profile
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

