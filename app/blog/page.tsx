'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { Calendar, User, ArrowRight } from 'lucide-react';

const blogPosts = [
  {
    id: 1,
    title: 'How to Get Your First Freelance Project',
    excerpt: 'Learn the essential steps to land your first project as a freelancer on TalentBridge+.',
    author: 'TalentBridge Team',
    date: '2024-01-15',
    category: 'Freelancing',
  },
  {
    id: 2,
    title: 'Best Practices for Skill Verification',
    excerpt: 'Tips on how to showcase your skills effectively and get verified quickly.',
    author: 'TalentBridge Team',
    date: '2024-01-10',
    category: 'Skills',
  },
  {
    id: 3,
    title: 'Creating Transparent Contracts: A Guide',
    excerpt: 'Learn how to set up clear, fair contracts that protect both clients and freelancers.',
    author: 'TalentBridge Team',
    date: '2024-01-05',
    category: 'Contracts',
  },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-900">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-4 text-center text-gray-800 dark:text-gray-200">Blog</h1>
          <p className="text-xl text-center text-gray-600 dark:text-gray-400 mb-12">
            Tips, guides, and insights for freelancers and clients
          </p>

          <div className="space-y-6">
            {blogPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow"
              >
                <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-4">
                  <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full text-xs font-semibold">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-1">
                    <Calendar size={14} />
                    {new Date(post.date).toLocaleDateString()}
                  </div>
                  <div className="flex items-center gap-1">
                    <User size={14} />
                    {post.author}
                  </div>
                </div>
                <h2 className="text-2xl font-bold mb-3 text-gray-800 dark:text-gray-200">{post.title}</h2>
                <p className="text-gray-600 dark:text-gray-400 mb-4">{post.excerpt}</p>
                <Link
                  href="#"
                  className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 hover:underline font-semibold"
                >
                  Read More <ArrowRight size={16} />
                </Link>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-600 dark:text-gray-400 mb-4">More articles coming soon!</p>
            <Link
              href="/"
              className="inline-block px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

