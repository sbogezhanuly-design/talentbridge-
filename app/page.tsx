import Link from 'next/link';
import { ArrowRight, CheckCircle, Code, Users, Shield, Sparkles, Zap, TrendingUp, Brain } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-100 dark:from-dark-900 dark:via-dark-800 dark:to-dark-900">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-20 text-center">
          <div className="mb-6 flex justify-center">
            <Sparkles className="text-primary-600 animate-pulse" size={48} />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary-600 via-primary-500 to-primary-800 bg-clip-text text-transparent animate-fade-in">
            TalentBridge+
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto animate-slide-up">
            Connect talented developers with projects. Skill verification, transparent contracts, and mentorship built-in.
          </p>
          <div className="flex gap-4 justify-center flex-wrap animate-slide-up">
            <Link
              href="/register"
              className="px-8 py-4 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center gap-2"
            >
              <Zap size={20} />
              Get Started
              <ArrowRight className="inline" size={20} />
            </Link>
            <Link
              href="/projects"
              className="px-8 py-4 bg-white dark:bg-dark-800 text-primary-600 dark:text-primary-400 rounded-lg font-semibold hover:bg-gray-50 dark:hover:bg-dark-700 transition-all border-2 border-primary-600 dark:border-primary-400 flex items-center gap-2"
            >
              <Code size={20} />
              Browse Projects
            </Link>
            <Link
              href="/talent-demand"
              className="px-8 py-4 bg-white dark:bg-dark-800 text-primary-600 dark:text-primary-400 rounded-lg font-semibold hover:bg-gray-50 dark:hover:bg-dark-700 transition-all border-2 border-primary-600 dark:border-primary-400 flex items-center gap-2"
            >
              <TrendingUp size={20} />
              TalentDemand AI
            </Link>
            <Link
              href="/student-analysis"
              className="px-8 py-4 bg-white dark:bg-dark-800 text-primary-600 dark:text-primary-400 rounded-lg font-semibold hover:bg-gray-50 dark:hover:bg-dark-700 transition-all border-2 border-primary-600 dark:border-primary-400 flex items-center gap-2"
            >
              <Brain size={20} />
              Student Analysis
            </Link>
          </div>
        </section>

        {/* Features Section */}
        <section className="container mx-auto px-4 py-20">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800 dark:text-gray-200">
            Why TalentBridge+?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-dark-800 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <Shield className="text-primary-600 mb-4" size={48} />
              <h3 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-200">Skill Verification</h3>
              <p className="text-gray-600 dark:text-gray-400">
                AI-powered code review and skill assessment ensures you work with verified talent.
              </p>
            </div>
            <div className="bg-white dark:bg-dark-800 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <Code className="text-primary-600 mb-4" size={48} />
              <h3 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-200">Transparent Contracts</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Clear milestones, transparent payment terms, and automated contract execution.
              </p>
            </div>
            <div className="bg-white dark:bg-dark-800 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <Users className="text-primary-600 mb-4" size={48} />
              <h3 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-200">Mentorship</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Connect with experienced developers for code reviews and mentorship sessions.
              </p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-primary-600 dark:bg-primary-800 text-white py-20">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold mb-2">100+</div>
                <div className="text-primary-200">Verified Developers</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">500+</div>
                <div className="text-primary-200">Active Projects</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">95%</div>
                <div className="text-primary-200">Success Rate</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">24/7</div>
                <div className="text-primary-200">Support</div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

