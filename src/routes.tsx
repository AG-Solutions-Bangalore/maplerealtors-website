import { createBrowserRouter, Navigate, type RouteObject } from 'react-router'
import { SiteLayout } from './components/layouts/SiteLayout'
import { AboutPage } from './modules/about'
import { Gallery } from './modules/gallery'
import { DetailPanel, Home } from './modules/home'

export const routeConfig: RouteObject[] = [
  {
    element: <SiteLayout />,
    children: [
      {
        path: '/',
        element: <Home />,
        children: [
          { path: 'projects/:slug?', element: <DetailPanel type="gallery" /> },
          { path: 'services/:slug?', element: <DetailPanel type="service" /> },
          { path: 'video', element: <Navigate to="/gallery/" replace /> },
          { path: 'contact', element: <Navigate to="/#contact" replace /> },
          { path: 'share/:slug', element: <DetailPanel type="share" /> },
        ],
      },
      { path: '/about', element: <AboutPage /> },
      { path: '/gallery', element: <Gallery /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
]

export function createAppRouter() {
  return createBrowserRouter(routeConfig)
}

export const router = typeof window !== 'undefined' ? createAppRouter() : undefined
