import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-dark-800 dark:bg-dark-900 text-gray-300 py-12 mt-20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">TalentBridge+</h3>
            <p className="text-sm">
              Connecting talented developers with projects through skill verification and transparent contracts.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Platform</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/projects" className="hover:text-primary-400">Browse Projects</Link></li>
              <li><Link href="/developers" className="hover:text-primary-400">Find Developers</Link></li>
              <li><Link href="/how-it-works" className="hover:text-primary-400">How It Works</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/blog" className="hover:text-primary-400">Blog</Link></li>
              <li><Link href="/help" className="hover:text-primary-400">Help Center</Link></li>
              <li><Link href="/api-docs" className="hover:text-primary-400">API Documentation</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/terms" className="hover:text-primary-400">Terms of Service</Link></li>
              <li><Link href="/privacy" className="hover:text-primary-400">Privacy Policy</Link></li>
              <li><Link href="/contact" className="hover:text-primary-400">Contact</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-dark-700 mt-8 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} TalentBridge+. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

