import type { RouteRecord } from 'vite-react-ssg'
import { App } from '@/components/App'
import { routeDictionary } from './dictionary'
import { mainConfig } from '@/config/Main'
import { Redirect } from '@/components/Redirect'

// app layout pages
import { HomePage } from '@/pages/HomePage'
import { AboutPage } from '@/pages/AboutPage'
import { OsProjectPage } from '@/pages/OsProjectPage'
import { CsProjectPage } from '@/pages/CsProjectPage'

export const routes: RouteRecord[] = [
  {
    id: 'App',
    path: '/',
    element: <App />,
    children: [
      {
        id: 'HomePage',
        index: true,
        element: <HomePage />,
      },
      {
        id: 'AboutPage',
        path: routeDictionary.about(),
        element: <AboutPage />,
      },
      ...mainConfig.csProjects.map((project) => ({
        id: `CsProjectPage--${project.href}`,
        path: routeDictionary.project(project.href),
        element: <CsProjectPage project={project} />,
      })),
      ...mainConfig.osProjects.map((project) => ({
        id: `OsProjectPage--${project.href}`,
        path: routeDictionary.project(project.href),
        element: <OsProjectPage project={project} />,
      })),
      {
        id: '404',
        path: '*',
        element: <Redirect to={routeDictionary.home()} />,
      },
    ],
  },
]
