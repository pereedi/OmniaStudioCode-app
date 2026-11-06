import React from 'react'
import { ThemeContext } from './context/ThemeContext'
import { useTheme } from './hooks/useTheme'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import AiShowcase from './components/AiShowcase'
import WorkflowPipeline from './components/WorkflowPipeline'
import Extensions from './components/Extensions'
import Languages from './components/Languages'
import Benchmarks from './components/Benchmarks'
import Themes from './components/Themes'
import CommunityMetrics from './components/CommunityMetrics'
import DownloadCTA from './components/DownloadCTA'
import Footer from './components/Footer'

export default function App() {
  const themeState = useTheme()

  return (
    <ThemeContext.Provider value={themeState}>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <AiShowcase />
        <WorkflowPipeline />
        <Extensions />
        <Languages />
        <Benchmarks />
        <Themes />
        <CommunityMetrics />
        <DownloadCTA />
      </main>
      <Footer />
    </ThemeContext.Provider>
  )
}
