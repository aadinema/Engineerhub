import { Link } from 'react-router-dom'
import { solutionPages } from '../pages/Solutions/solutionsData'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative bg-[#002D31] text-white pt-20 pb-10 overflow-hidden">
      {/* Star/Node Background Pattern (Simplified) */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="star-pattern" width="100" height="100" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="currentColor" />
              <circle cx="50" cy="50" r="1" fill="currentColor" />
              <circle cx="80" cy="20" r="0.5" fill="currentColor" />
              <circle cx="20" cy="70" r="0.5" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#star-pattern)" />
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-16">
          {/* Brand and Description */}
          <div className="space-y-6">
            <Link className="flex items-center gap-3 group" to="/">
              <div className="flex items-baseline text-white font-light tracking-[0.25em] text-2xl font-sans uppercase">
                <span>E</span>
                <span>N</span>
                <span>G</span>
                <span>I</span>
                <span className="relative">
                  N
                  <span className="absolute inset-0 flex items-center justify-center translate-x-[2px] opacity-70">
                    /
                  </span>
                </span>
                <span>EERSHUB</span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              EngineerHub is a leading provider of innovative engineering solutions, 
              connecting top-tier talent with groundbreaking projects across the globe.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full border border-white/20 hover:bg-white hover:text-[#002D31] transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full border border-white/20 hover:bg-white hover:text-[#002D31] transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg>
              </a>
            </div>
          </div>

          {/* Solutions Column */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold tracking-wide">Solutions</h3>
            <ul className="space-y-4">
              {solutionPages.map((solution) => (
                <li key={solution.slug}>
                  <Link 
                    to={`/solutions/${solution.slug}`} 
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {solution.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold tracking-wide">Contact Us</h3>
            <div className="space-y-4 text-sm text-gray-400">
              <p className="flex items-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 mt-0.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                <span>+1 (800) 123-4567</span>
              </p>
              <div className="space-y-4 pt-2">
                <div>
                  <p className="text-white font-medium mb-1">Corporate Headquarters</p>
                  <p>123 Innovation Drive, Suite 500</p>
                  <p>San Francisco, CA 94105</p>
                </div>
                <div>
                  <p className="text-white font-medium mb-1">Regional Office</p>
                  <p>456 Engineering Way</p>
                  <p>Austin, TX 78701</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>© {currentYear} EngineerHub. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link to="/cookies" className="hover:text-white transition-colors">Cookie Settings</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
