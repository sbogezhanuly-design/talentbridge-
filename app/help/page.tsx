'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { HelpCircle, Search, ChevronDown } from 'lucide-react';
import { useState } from 'react';

const faqs = [
  {
    question: 'How do I register as a developer?',
    answer: 'Click "Sign Up" in the navigation, choose "Freelancer/Developer" as your role, fill in your details including skills and portfolio links, and submit the form.',
  },
  {
    question: 'How does skill verification work?',
    answer: 'Submit code samples or portfolio links. Our AI system analyzes your work, and verified experts review it. Once approved, you get a verified badge on your profile.',
  },
  {
    question: 'How do I post a project?',
    answer: 'After logging in as a Client, click "Create Project" in the navigation. Fill in project details, required skills, budget, and timeline. Your project will be visible to all developers.',
  },
  {
    question: 'How do I find developers?',
    answer: 'Click "Find Developers" in the navigation. You can browse all developers, search by name or skills, and view their profiles with contact information and portfolios.',
  },
  {
    question: 'How are contracts managed?',
    answer: 'Once you select a developer, you can create a contract with clear milestones, payment terms, and timelines. Both parties can track progress and update status transparently.',
  },
  {
    question: 'What payment methods are accepted?',
    answer: 'We support various payment methods including credit cards, bank transfers, and digital wallets. Payment is held in escrow until project milestones are completed.',
  },
];

export default function HelpPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [search, setSearch] = useState('');

  const filteredFaqs = faqs.filter(faq =>
    faq.question.toLowerCase().includes(search.toLowerCase()) ||
    faq.answer.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-900">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold mb-4 text-center text-gray-800 dark:text-gray-200">Help Center</h1>
          <p className="text-xl text-center text-gray-600 dark:text-gray-400 mb-8">
            Find answers to common questions
          </p>

          <div className="mb-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search for help..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-dark-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-dark-800 dark:text-white"
              />
            </div>
          </div>

          <div className="space-y-4">
            {filteredFaqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white dark:bg-dark-800 rounded-xl shadow-lg overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 dark:hover:bg-dark-700 transition"
                >
                  <span className="font-semibold text-gray-800 dark:text-gray-200">{faq.question}</span>
                  <ChevronDown
                    className={`text-gray-400 transition-transform ${openIndex === index ? 'transform rotate-180' : ''}`}
                    size={20}
                  />
                </button>
                {openIndex === index && (
                  <div className="px-6 pb-4 text-gray-600 dark:text-gray-400">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-12 bg-primary-50 dark:bg-primary-900/20 rounded-xl p-8 text-center">
            <HelpCircle className="mx-auto mb-4 text-primary-600" size={48} />
            <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-200">Still need help?</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Contact our support team and we'll get back to you as soon as possible.
            </p>
            <a
              href="/contact"
              className="inline-block px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition"
            >
              Contact Support
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

