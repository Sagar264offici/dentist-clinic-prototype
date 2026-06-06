import { useState, useEffect } from 'react'
import Home from './pages/Home'

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    // Check local storage or system preferences
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme) {
      return savedTheme === 'dark'
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    const root = window.document.documentElement
    if (darkMode) {
      root.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      root.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }, [darkMode])

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev)
  }

  return (
    <div className="min-h-screen transition-colors duration-300 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50 selection:bg-teal-500 selection:text-white">
      {/* Skip to Content for A11y keyboard users */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-teal-600 focus:text-white focus:rounded-md focus:shadow-md"
      >
        Skip to main content
      </a>

      <Home darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
    </div>
  )
}

export default App
