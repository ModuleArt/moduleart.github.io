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
import { DocumentPage } from '@/pages/DocumentPage'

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
      ...mainConfig.csProjects.map<RouteRecord>((project) => ({
        id: `CsProjectPage--${project.href}`,
        path: routeDictionary.project(project),
        element: <CsProjectPage project={project} />,
      })),
      ...mainConfig.csProjects
        .map((project) =>
          project.documents
            ? project.documents.map<RouteRecord>((document) => ({
                id: `CsProjectDocumentPage--${document.href}`,
                path: routeDictionary.document(project, document),
                element: <DocumentPage project={project} document={document} />,
              }))
            : [],
        )
        .flat(),
      ...mainConfig.osProjects.map<RouteRecord>((project) => ({
        id: `OsProjectPage--${project.href}`,
        path: routeDictionary.project(project),
        element: <OsProjectPage project={project} />,
      })),
      ...mainConfig.osProjects
        .map((project) =>
          project.documents
            ? project.documents.map<RouteRecord>((document) => ({
                id: `OsProjectDocumentPage--${document.href}`,
                path: routeDictionary.document(project, document),
                element: <DocumentPage project={project} document={document} />,
              }))
            : [],
        )
        .flat(),
      {
        id: '404',
        path: '*',
        element: <Redirect to={routeDictionary.home()} />,
      },
    ],
  },
]
