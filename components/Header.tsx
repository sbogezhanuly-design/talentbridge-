'use client';

import Link from 'next/link';
import { useAuthStore } from '@/lib/store';
import { User, LogOut, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Header() {
  const { user, logout, isAuthenticated } = useAuthStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  // Prevent hydration mismatch by only rendering auth-dependent content after mount
  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <header className="bg-white dark:bg-dark-800 shadow-md sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-primary-600 dark:text-primary-400">
            TalentBridge+
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/projects" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400">
              Projects
            </Link>
            <Link href="/developers" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400">
              Find Developers
            </Link>
            {mounted && isAuthenticated() && (
              <Link href="/skills" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400">
                Skills
              </Link>
            )}
            {mounted && isAuthenticated() && (
              <>
                <Link href="/create-project" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400">
                  Create Project
                </Link>
                <Link href="/profile" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400">
                  Profile
                </Link>
              </>
            )}
            <Link href="/api-keys-setup" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400">
              API Setup
            </Link>
            {mounted ? (
              isAuthenticated() ? (
                <>
                  <Link href="/dashboard" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400">
                    Dashboard
                  </Link>
                  <Link href="/profile" className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400">
                    <User size={20} />
                    {user?.firstName}
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                  >
                    <LogOut size={20} />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link href="/login" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400">
                    Login
                  </Link>
                  <Link href="/register" className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition">
                    Sign Up
                  </Link>
                </>
              )
            ) : (
              <>
                <Link href="/login" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400">
                  Login
                </Link>
                <Link href="/register" className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition">
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700 dark:text-gray-300"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 space-y-4">
            <Link href="/projects" className="block text-gray-700 dark:text-gray-300">Projects</Link>
            <Link href="/developers" className="block text-gray-700 dark:text-gray-300">Developers</Link>
            {mounted && isAuthenticated() ? (
              <>
                <Link href="/dashboard" className="block text-gray-700 dark:text-gray-300">Dashboard</Link>
                <Link href="/profile" className="block text-gray-700 dark:text-gray-300">Profile</Link>
                <button onClick={handleLogout} className="block text-red-500">Logout</button>
              </>
            ) : (
              <>
                <Link href="/login" className="block text-gray-700 dark:text-gray-300">Login</Link>
                <Link href="/register" className="block text-primary-600 dark:text-primary-400">Sign Up</Link>
              </>
            )}
          </div>
        )}
      </nav>
    </header>
  );
}

