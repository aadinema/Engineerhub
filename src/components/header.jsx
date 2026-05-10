import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { solutionPages } from '../pages/Solutions/solutionsData'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isSolutionsOpen, setIsSolutionsOpen] = useState(false)
  const location = useLocation()
  const { isAuthenticated, session, logout } = useAuth()

  const navItems = [
    { label: 'About', href: '/about', sectionId: 'about' },
    { label: 'Contact', href: '/contact', sectionId: 'contact' },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <nav className="container mx-auto flex items-center justify-between py-4 px-4">
        <Link className="flex items-center gap-3 group" to="/">
          <div className="flex items-baseline text-[#1a2b3c] font-light tracking-[0.25em] text-2xl font-sans uppercase">
            <span>E</span>
            <span>N</span>
            <span>G</span>
            <span>I</span>
            <span className="relative">
              {/* The Stylized 'N' with double bar */}
              N
              <span className="absolute inset-0 flex items-center justify-center translate-x-[2px] opacity-70">
                /
              </span>
            </span>
            <span>EERSHUB</span>
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          <div
            className="relative"
            onMouseEnter={() => setIsSolutionsOpen(true)}
            onMouseLeave={() => setIsSolutionsOpen(false)}
          >
            <button
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium transition-colors rounded-lg hover:bg-muted ${
                location.pathname.startsWith('/solutions') ? 'text-primary bg-muted' : 'text-foreground/80 hover:text-primary'
              }`}
              onClick={() => setIsSolutionsOpen((current) => !current)}
            >
              Solutions
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`transition-transform ${isSolutionsOpen ? 'rotate-180' : ''}`}
              >
                <path d="m6 9 6 6 6-6"></path>
              </svg>
            </button>

            {isSolutionsOpen ? (
              <div className="absolute left-0 mt-2 w-[350px] rounded-3xl bg-card border border-border shadow-lg p-6">
                <div className="flex flex-col gap-2">
                  {solutionPages.map((solution) => (
                    <Link
                      key={solution.slug}
                      to={`/solutions/${solution.slug}`}
                      className="rounded-xl px-2 py-3 text-foreground/90 text-[38px] leading-tight hover:bg-muted transition-colors"
                      style={{ fontSize: '20px', lineHeight: 1.2 }}
                    >
                      {solution.title}
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          {navItems.map((item) => (
            <NavLink
              key={item.sectionId}
              className={({ isActive }) =>
                `flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors rounded-lg hover:bg-muted ${
                  isActive ? 'text-primary bg-muted' : 'text-foreground/80 hover:text-primary'
                }`
              }
              to={item.href}
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <Link
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold transition-all duration-300 hover:bg-muted hover:text-foreground h-9 rounded-md px-4"
                to={session?.user?.role === 'admin' ? '/dashboard/content' : '/dashboard/leads'}
              >
                Dashboard
              </Link>
              <button
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold transition-all duration-300 hover:bg-muted hover:text-foreground h-9 rounded-md px-4"
                onClick={logout}
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold transition-all duration-300 hover:bg-muted hover:text-foreground h-9 rounded-md px-4"
              to="/auth"
            >
              Sign In
            </Link>
          )}
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold bg-primary text-primary-foreground hover:bg-primary/90 hover:-translate-y-0.5 shadow-sm hover:shadow-md transition-all duration-300 h-9 rounded-md px-4"
          >
            Request Demo
          </Link>
          <div className="relative">
            <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold hover:bg-muted h-10 w-10 text-foreground/70 hover:text-primary transition-all duration-300" title="Easy Assist">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-headset h-5 w-5">
                <path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z"></path>
                <path d="M21 16v2a4 4 0 0 1-4 4h-5"></path>
              </svg>
            </button>
          </div>
        </div>

        <button
          className="lg:hidden p-2 text-foreground rounded-lg hover:bg-muted transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x h-6 w-6">
              <path d="M18 6 6 18"></path>
              <path d="m6 6 12 12"></path>
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-menu h-6 w-6">
              <line x1="4" x2="20" y1="12" y2="12"></line>
              <line x1="4" x2="20" y1="6" y2="6"></line>
              <line x1="4" x2="20" y1="18" y2="18"></line>
            </svg>
          )}
        </button>
      </nav>

      {isMenuOpen && (
        <div className="lg:hidden border-t border-border/50 bg-background/95 backdrop-blur-md p-4 animate-in slide-in-from-top duration-300">
          <div className="flex flex-col gap-4">
            {solutionPages.map((solution) => (
              <Link
                key={solution.slug}
                className="text-sm font-medium p-2 rounded-lg transition-colors hover:bg-muted"
                to={`/solutions/${solution.slug}`}
                onClick={() => setIsMenuOpen(false)}
              >
                {solution.title}
              </Link>
            ))}
            <hr className="border-border/50" />
            {navItems.map((item) => (
              <NavLink
                key={item.sectionId}
                className={({ isActive }) =>
                  `text-sm font-medium p-2 rounded-lg transition-colors ${
                    isActive ? 'bg-muted text-primary' : 'hover:bg-muted'
                  }`
                }
                to={item.href}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
            <hr className="border-border/50" />
            {isAuthenticated ? (
              <>
                <Link
                  className="text-sm font-medium p-2 hover:bg-muted rounded-lg transition-colors"
                  to={session?.user?.role === 'admin' ? '/dashboard/content' : '/dashboard/leads'}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Dashboard
                </Link>
                <button
                  className="text-sm font-medium p-2 hover:bg-muted rounded-lg transition-colors text-left"
                  onClick={() => {
                    logout()
                    setIsMenuOpen(false)
                  }}
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                className="text-sm font-medium p-2 hover:bg-muted rounded-lg transition-colors"
                to="/auth"
                onClick={() => setIsMenuOpen(false)}
              >
                Sign In
              </Link>
            )}
            <Link
              to="/contact"
              onClick={() => setIsMenuOpen(false)}
              className="block text-center w-full py-3 bg-primary text-primary-foreground font-semibold rounded-lg shadow-sm hover:bg-primary/90 transition-all"
            >
              Request Demo
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}

export default Header
