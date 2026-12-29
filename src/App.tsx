
import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { SiteLayout } from './components/layouts/SiteLayout'
import { Home } from './modules/home'
import { DetailPanel } from './modules/home/DetailPanel'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<Home />}>
            <Route path="about" element={<DetailPanel type="about" />} />
            <Route path="projects/:slug?" element={<DetailPanel type="gallery" />} />
            <Route path="services/:slug?" element={<DetailPanel type="service" />} />
            <Route path="team" element={<DetailPanel type="team" />} />
            <Route path="video" element={<DetailPanel type="video" />} />
            <Route path="contact" element={<DetailPanel type="contact" />} />
            <Route path="privacy" element={<DetailPanel type="privacy" />} />
            <Route path="share/:slug" element={<DetailPanel type="share" />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
