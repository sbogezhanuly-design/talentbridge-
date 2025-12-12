'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-900">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold mb-4 text-gray-800 dark:text-gray-200">Terms of Service</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">Last updated: {new Date().toLocaleDateString()}</p>

          <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-8 space-y-6">
            <section>
              <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-200">1. Acceptance of Terms</h2>
              <p className="text-gray-600 dark:text-gray-400">
                By accessing and using TalentBridge+, you accept and agree to be bound by the terms and provision of this agreement.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-200">2. Use License</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-2">
                Permission is granted to temporarily use TalentBridge+ for personal and commercial project management purposes.
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                This license shall automatically terminate if you violate any of these restrictions.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-200">3. User Accounts</h2>
              <p className="text-gray-600 dark:text-gray-400">
                You are responsible for maintaining the confidentiality of your account and password. You agree to accept responsibility for all activities that occur under your account.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-200">4. Project and Contract Terms</h2>
              <p className="text-gray-600 dark:text-gray-400">
                All projects and contracts created through TalentBridge+ are subject to the terms agreed upon by the parties involved. TalentBridge+ acts as a platform facilitator and is not responsible for contract disputes.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-200">5. Limitation of Liability</h2>
              <p className="text-gray-600 dark:text-gray-400">
                TalentBridge+ shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of the platform.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

