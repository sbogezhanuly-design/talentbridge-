'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { FileText, Copy, Check } from 'lucide-react';
import { useState } from 'react';

export default function APIKeysSetupPage() {
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const backendEnvExample = `# Database (REQUIRED)
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/talentbridge

# JWT Secret (REQUIRED - Generate a strong random string)
JWT_SECRET=your-super-secret-jwt-key-minimum-32-characters-long

# Server (REQUIRED)
PORT=3001
FRONTEND_URL=http://localhost:3000

# OpenAI API (OPTIONAL - For AI skill verification)
# Get your key from: https://platform.openai.com/api-keys
OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

# Stripe (OPTIONAL - For payments)
# Get your keys from: https://dashboard.stripe.com/apikeys
STRIPE_SECRET_KEY=sk_test_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
STRIPE_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

# Email Service (OPTIONAL - For notifications)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password`;

  const frontendEnvExample = `# API Configuration (REQUIRED)
NEXT_PUBLIC_API_URL=http://localhost:3001/api`;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-900">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4 text-gray-800 dark:text-gray-200">
              🔑 API Keys Configuration
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Follow these steps to configure your API keys
            </p>
          </div>

          <div className="space-y-8">
            {/* Step 1 */}
            <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-200 flex items-center gap-2">
                <span className="bg-primary-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">1</span>
                Backend Environment File
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Create <code className="bg-gray-100 dark:bg-dark-700 px-2 py-1 rounded">backend/.env</code> file:
              </p>
              <div className="relative">
                <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
                  <code>{backendEnvExample}</code>
                </pre>
                <button
                  onClick={() => copyToClipboard(backendEnvExample, 'backend')}
                  className="absolute top-2 right-2 p-2 bg-gray-700 hover:bg-gray-600 rounded text-white"
                >
                  {copied === 'backend' ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>
              <div className="mt-4 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                <p className="text-sm text-yellow-800 dark:text-yellow-200">
                  <strong>Important:</strong> Replace placeholder values with your actual keys. 
                  Generate JWT_SECRET using: <code className="bg-yellow-100 dark:bg-yellow-900 px-2 py-1 rounded">openssl rand -base64 32</code>
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-200 flex items-center gap-2">
                <span className="bg-primary-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">2</span>
                Frontend Environment File
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Create <code className="bg-gray-100 dark:bg-dark-700 px-2 py-1 rounded">frontend/.env</code> file:
              </p>
              <div className="relative">
                <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
                  <code>{frontendEnvExample}</code>
                </pre>
                <button
                  onClick={() => copyToClipboard(frontendEnvExample, 'frontend')}
                  className="absolute top-2 right-2 p-2 bg-gray-700 hover:bg-gray-600 rounded text-white"
                >
                  {copied === 'frontend' ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-200 flex items-center gap-2">
                <span className="bg-primary-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">3</span>
                Quick Commands
              </h2>
              <div className="space-y-4">
                <div className="bg-gray-50 dark:bg-dark-700 p-4 rounded-lg">
                  <p className="font-semibold mb-2 text-gray-800 dark:text-gray-200">Copy example files:</p>
                  <pre className="bg-gray-900 text-gray-100 p-3 rounded text-sm overflow-x-auto">
                    <code>cp backend/env.example backend/.env{'\n'}cp frontend/env.example frontend/.env</code>
                  </pre>
                </div>
                <div className="bg-gray-50 dark:bg-dark-700 p-4 rounded-lg">
                  <p className="font-semibold mb-2 text-gray-800 dark:text-gray-200">Then edit the files and add your keys</p>
                </div>
              </div>
            </div>

            {/* Links */}
            <div className="bg-primary-50 dark:bg-primary-900/20 rounded-xl p-8">
              <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-200">🔗 Get Your API Keys</h3>
              <div className="space-y-2">
                <a
                  href="https://platform.openai.com/api-keys"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-3 bg-white dark:bg-dark-800 rounded-lg hover:shadow-md transition"
                >
                  <strong className="text-primary-600 dark:text-primary-400">OpenAI API Keys</strong>
                  <p className="text-sm text-gray-600 dark:text-gray-400">For AI-powered skill verification</p>
                </a>
                <a
                  href="https://dashboard.stripe.com/apikeys"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-3 bg-white dark:bg-dark-800 rounded-lg hover:shadow-md transition"
                >
                  <strong className="text-primary-600 dark:text-primary-400">Stripe API Keys</strong>
                  <p className="text-sm text-gray-600 dark:text-gray-400">For payment processing (optional)</p>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 p-6 bg-green-50 dark:bg-green-900/20 rounded-xl">
            <p className="text-green-800 dark:text-green-200">
              <strong>✅ After adding keys:</strong> Run <code className="bg-green-100 dark:bg-green-900 px-2 py-1 rounded">docker-compose up -d</code> or start the services manually.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

