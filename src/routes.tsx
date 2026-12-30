import { createBrowserRouter, Navigate, type RouteObject } from 'react-router'
import { SiteLayout } from './components/layouts/SiteLayout'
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
          { path: 'about', element: <DetailPanel type="about" /> },
          { path: 'projects/:slug?', element: <DetailPanel type="gallery" /> },
          { path: 'services/:slug?', element: <DetailPanel type="service" /> },
          { path: 'team', element: <DetailPanel type="team" /> },
          { path: 'video', element: <Navigate to="/gallery/" replace /> },
          { path: 'contact', element: <Navigate to="/#contact" replace /> },
          { path: 'share/:slug', element: <DetailPanel type="share" /> },
        ],
      },
      { path: '/gallery', element: <Gallery /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
]

export function createAppRouter() {
  return createBrowserRouter(routeConfig)
}

export const router = typeof window !== 'undefined' ? createAppRouter() : undefined
