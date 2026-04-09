import { Suspense, lazy } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { StatusBar } from '../components/StatusBar'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { useReducedMotion } from '../hooks/useReducedMotion'

const WebGLBackground = lazy(() => import('../fx/WebGLBackground'))

export function Layout() {
  const location = useLocation()
  const reducedMotion = useReducedMotion()
  const t = reducedMotion ? 0 : 0.42

  return (
    <>
      {!reducedMotion && (
        <Suspense fallback={<div className="fx-fallback" aria-hidden />}>
          <WebGLBackground />
        </Suspense>
      )}
      {reducedMotion && <div className="fx-fallback" aria-hidden />}

      <StatusBar />
      <Header />

      <div className="layout-main">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: t, ease: [0.22, 1, 0.36, 1] }}
            style={{ width: '100%' }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </div>

      <Footer />
    </>
  )
}
