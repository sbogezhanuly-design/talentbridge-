'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ExternalLink, Code, Key } from 'lucide-react';
import Link from 'next/link';

export default function APIDocsPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-900">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-4 text-center text-gray-800 dark:text-gray-200">API Documentation</h1>
          <p className="text-xl text-center text-gray-600 dark:text-gray-400 mb-12">
            Integrate TalentBridge+ API into your applications
          </p>

          <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-8 mb-8">
            <div className="flex items-center gap-3 mb-6">
              <Code className="text-primary-600" size={32} />
              <div>
                <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200">Interactive API Documentation</h2>
                <p className="text-gray-600 dark:text-gray-400">Explore all available endpoints with Swagger UI</p>
              </div>
            </div>
            <Link
              href="http://localhost:3001/api/docs"
              target="_blank"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition"
            >
              <ExternalLink size={20} />
              Open Swagger Documentation
            </Link>
          </div>

          <div className="space-y-6">
            <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-8">
              <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-200">Base URL</h3>
              <code className="block bg-gray-100 dark:bg-dark-700 px-4 py-2 rounded text-sm">
                http://localhost:3001/api
              </code>
            </div>

            <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-8">
              <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-200 flex items-center gap-2">
                <Key size={20} />
                Authentication
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Most endpoints require authentication. Include the JWT token in the Authorization header:
              </p>
              <code className="block bg-gray-100 dark:bg-dark-700 px-4 py-2 rounded text-sm">
                Authorization: Bearer YOUR_JWT_TOKEN
              </code>
            </div>

            <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-8">
              <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-200">Available Endpoints</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Authentication</h4>
                  <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                    <li><code className="bg-gray-100 dark:bg-dark-700 px-2 py-1 rounded">POST /auth/register</code> - Register new user</li>
                    <li><code className="bg-gray-100 dark:bg-dark-700 px-2 py-1 rounded">POST /auth/login</code> - Login user</li>
                    <li><code className="bg-gray-100 dark:bg-dark-700 px-2 py-1 rounded">GET /auth/profile</code> - Get current user</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Users</h4>
                  <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                    <li><code className="bg-gray-100 dark:bg-dark-700 px-2 py-1 rounded">GET /users</code> - List users</li>
                    <li><code className="bg-gray-100 dark:bg-dark-700 px-2 py-1 rounded">GET /users/:id</code> - Get user by ID</li>
                    <li><code className="bg-gray-100 dark:bg-dark-700 px-2 py-1 rounded">GET /users/me</code> - Get current user</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Projects</h4>
                  <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                    <li><code className="bg-gray-100 dark:bg-dark-700 px-2 py-1 rounded">GET /projects</code> - List projects</li>
                    <li><code className="bg-gray-100 dark:bg-dark-700 px-2 py-1 rounded">POST /projects</code> - Create project</li>
                    <li><code className="bg-gray-100 dark:bg-dark-700 px-2 py-1 rounded">GET /projects/:id</code> - Get project</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

