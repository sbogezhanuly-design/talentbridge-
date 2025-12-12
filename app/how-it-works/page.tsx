'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { CheckCircle, Users, Shield, Code, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-900">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-4 text-center text-gray-800 dark:text-gray-200">How It Works</h1>
          <p className="text-xl text-center text-gray-600 dark:text-gray-400 mb-12">
            Simple steps to connect talented developers with projects
          </p>

          <div className="space-y-8">
            <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-8">
              <div className="flex items-start gap-4">
                <div className="bg-primary-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl flex-shrink-0">
                  1
                </div>
                <div>
                  <h2 className="text-2xl font-bold mb-2 text-gray-800 dark:text-gray-200">Create Your Account</h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Sign up as a Freelancer or Client. Add your skills, portfolio, and contact information.
                  </p>
                  <Link href="/register" className="text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1">
                    Get Started <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-8">
              <div className="flex items-start gap-4">
                <div className="bg-primary-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl flex-shrink-0">
                  2
                </div>
                <div>
                  <h2 className="text-2xl font-bold mb-2 text-gray-800 dark:text-gray-200">Verify Your Skills</h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Submit code samples or portfolio for AI-powered skill verification. Get verified badges to stand out.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-8">
              <div className="flex items-start gap-4">
                <div className="bg-primary-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl flex-shrink-0">
                  3
                </div>
                <div>
                  <h2 className="text-2xl font-bold mb-2 text-gray-800 dark:text-gray-200">Post or Find Projects</h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Clients post projects with requirements. Freelancers browse and apply to projects matching their skills.
                  </p>
                  <div className="flex gap-4 mt-4">
                    <Link href="/create-project" className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition">
                      Post Project
                    </Link>
                    <Link href="/projects" className="px-4 py-2 bg-gray-200 dark:bg-dark-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-dark-600 transition">
                      Browse Projects
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-8">
              <div className="flex items-start gap-4">
                <div className="bg-primary-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl flex-shrink-0">
                  4
                </div>
                <div>
                  <h2 className="text-2xl font-bold mb-2 text-gray-800 dark:text-gray-200">Create Transparent Contracts</h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Set up contracts with clear milestones, payment terms, and timelines. Track progress transparently.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-8">
              <div className="flex items-start gap-4">
                <div className="bg-primary-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl flex-shrink-0">
                  5
                </div>
                <div>
                  <h2 className="text-2xl font-bold mb-2 text-gray-800 dark:text-gray-200">Collaborate & Get Mentorship</h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Work together with code reviews, get mentorship from experienced developers, and build your network.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 bg-primary-50 dark:bg-primary-900/20 rounded-xl p-8 text-center">
            <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-200">Ready to Get Started?</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Join TalentBridge+ today and connect with talented developers or find your next project.
            </p>
            <Link href="/register" className="inline-block px-8 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition">
              Sign Up Now
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

