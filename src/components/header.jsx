import React, { useState } from 'react'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <nav className="container mx-auto flex items-center justify-between py-4 px-4">
        {/* Logo Section */}
        <a className="flex items-center gap-3 group" href="/">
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
        </a>


        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-1">
          <div className="relative group">
            <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors rounded-lg hover:bg-muted cursor-default select-none">
              Solutions
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-chevron-down h-4 w-4 transition-transform group-hover:rotate-180">
                <path d="m6 9 6 6 6-6"></path>
              </svg>
            </button>
          </div>
          <div className="relative">
            <a className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors rounded-lg hover:bg-muted" href="/about">
              About
            </a>
          </div>
          <div className="relative">
            <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors rounded-lg hover:bg-muted">
              Contact
            </button>
          </div>
        </div>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <a className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold transition-all duration-300 hover:bg-muted hover:text-foreground h-9 rounded-md px-4" href="/auth">
            Sign In
          </a>
          <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold bg-primary text-primary-foreground hover:bg-primary/90 hover:-translate-y-0.5 shadow-sm hover:shadow-md transition-all duration-300 h-9 rounded-md px-4">
            Request Demo
          </button>
          <div className="relative">
            <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold hover:bg-muted h-10 w-10 text-foreground/70 hover:text-primary transition-all duration-300" title="Easy Assist">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-headset h-5 w-5">
                <path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z"></path>
                <path d="M21 16v2a4 4 0 0 1-4 4h-5"></path>
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden p-2 text-foreground rounded-lg hover:bg-muted transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-x h-6 w-6">
              <path d="M18 6 6 18"></path>
              <path d="m6 6 12 12"></path>
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-menu h-6 w-6">
              <line x1="4" x2="20" y1="12" y2="12"></line>
              <line x1="4" x2="20" y1="6" y2="6"></line>
              <line x1="4" x2="20" y1="18" y2="18"></line>
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-border/50 bg-background/95 backdrop-blur-md p-4 animate-in slide-in-from-top duration-300">
          <div className="flex flex-col gap-4">
            <a className="text-sm font-medium p-2 hover:bg-muted rounded-lg transition-colors" href="/solutions">Solutions</a>
            <a className="text-sm font-medium p-2 hover:bg-muted rounded-lg transition-colors" href="/about">About</a>
            <a className="text-sm font-medium p-2 hover:bg-muted rounded-lg transition-colors" href="/contact">Contact</a>
            <hr className="border-border/50" />
            <a className="text-sm font-medium p-2 hover:bg-muted rounded-lg transition-colors" href="/auth">Sign In</a>
            <button className="w-full py-3 bg-primary text-primary-foreground font-semibold rounded-lg shadow-sm hover:bg-primary/90 transition-all">
              Request Demo
            </button>
          </div>
        </div>
      )}
    </header>
  )
}

export default Header
