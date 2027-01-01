import { useLayoutEffect, useState } from 'react'
import { MotionConfig } from 'motion/react'
import { FeatureSection } from './components/FeatureSection'
import { FormatGuide } from './components/FormatGuide'
import { SiteFooter } from './components/SiteFooter'
import { SiteHeader } from './components/SiteHeader'
import { ValidationWorkspace } from './components/ValidationWorkspace'
import { HeroSection } from './components/HeroSection'
import type { Theme } from './types/theme'

function getInitialTheme(): Theme {
  const savedTheme = window.localStorage.getItem('cinwise-theme')
  if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('cinwise-theme', theme)
  }, [theme])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-canvas text-ink">
        <SiteHeader
          theme={theme}
          onToggleTheme={() => setTheme((currentTheme) => currentTheme === 'light' ? 'dark' : 'light')}
        />
        <main>
          <HeroSection />
          <ValidationWorkspace />
          <FeatureSection />
          <FormatGuide />
        </main>
        <SiteFooter />
      </div>
    </MotionConfig>
  )
}

export default App
