import { useEffect } from 'react'
import { Header } from './components/layout/Header'
import { Home } from './pages/Home'
import { useReadmeStore } from './store/readmeStore'

const App = () => {
  const { theme, toggleTheme } = useReadmeStore((state) => ({
    theme: state.theme,
    toggleTheme: state.toggleTheme,
  }))

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    root.classList.toggle('light', theme === 'light')
    window.localStorage.setItem('rg-theme', theme)
  }, [theme])

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <Home />
    </div>
  )
}

export default App
