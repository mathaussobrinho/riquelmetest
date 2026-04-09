import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { Layout } from './layout/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Certificados from './pages/Certificados'

const routerBasename =
  import.meta.env.BASE_URL === '/' ? undefined : import.meta.env.BASE_URL.replace(/\/$/, '')

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter basename={routerBasename}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="sobre" element={<About />} />
            <Route path="certificados" element={<Certificados />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  )
}
