import { Activity } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-dark-600/50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg gradient-neon flex items-center justify-center">
                <Activity className="w-5 h-5 text-dark-900" />
              </div>
              <span className="font-mono font-bold text-lg text-white">DevPulse</span>
            </div>
            <p className="text-dark-300 text-sm leading-relaxed">
              Developer analytics that helps teams ship better code, faster.
            </p>
          </div>

          <div>
            <h4 className="font-mono text-sm font-bold text-white mb-3">Product</h4>
            <ul className="space-y-2 text-sm text-dark-300">
              <li><a href="#features" className="hover:text-neon transition-colors">Features</a></li>
              <li><a href="#pricing" className="hover:text-neon transition-colors">Pricing</a></li>
              <li><a href="#integrations" className="hover:text-neon transition-colors">Integrations</a></li>
              <li><a href="#" className="hover:text-neon transition-colors">Changelog</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-sm font-bold text-white mb-3">Company</h4>
            <ul className="space-y-2 text-sm text-dark-300">
              <li><a href="#" className="hover:text-neon transition-colors">About</a></li>
              <li><a href="#" className="hover:text-neon transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-neon transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-neon transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-sm font-bold text-white mb-3">Legal</h4>
            <ul className="space-y-2 text-sm text-dark-300">
              <li><a href="#" className="hover:text-neon transition-colors">Privacy</a></li>
              <li><a href="#" className="hover:text-neon transition-colors">Terms</a></li>
              <li><a href="#" className="hover:text-neon transition-colors">Security</a></li>
              <li><a href="#" className="hover:text-neon transition-colors">DPA</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-dark-600/50 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-dark-400 font-mono">
            © 2026 DevPulse. Built with ❤️ for developers.
          </p>
          <div className="flex items-center gap-4 text-dark-400 text-xs font-mono">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-neon animate-pulse" />
              All systems operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
