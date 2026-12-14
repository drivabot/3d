// DrivaBot - drivabot.com
// Page shell of the viewer site: drivabot.com's Mantine theme (src/theme.ts, a copy). The site is shown framed by
// drivabot.com's /3d page, under its bar: a visit to the deployed site itself goes there, the same model and view.

import type { ReactNode } from 'react'
import { HeadContent, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'
import { ColorSchemeScript, MantineProvider } from '@mantine/core'
import appCss from '../styles.css?url'
import { cssVariablesResolver, theme } from '#/theme'

const SITE: string = import.meta.env.WEB_URL ?? 'https://drivabot.com'
// Before anything is drawn. Not in dev: a clone of this repo alone has no drivabot.com to frame its viewer.
const TO_SITE_SCRIPT = `if (window.self === window.top) location.replace(${JSON.stringify(`${SITE}/3d`)} + (location.pathname === '/' ? '' : location.pathname) + location.search)`

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'DrivaBot 3D — the robot in 3D' },
      { name: 'description', content: 'The 3D models of the DrivaBot robot: printed parts, hardware and assemblies. Turn them, take them apart, measure them.' },
      { name: 'theme-color', content: '#00C2FF' },
      { property: 'og:site_name', content: 'DrivaBot' },
      { property: 'og:title', content: 'DrivaBot 3D — the robot in 3D' },
      { property: 'og:image', content: 'https://drivabot.com/og.png' },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32.png' },
      { rel: 'icon', href: '/favicon.ico', sizes: '32x32 16x16' },
      { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
    ],
  }),
  component: () => <Outlet />,
  notFoundComponent: () => <p>404</p>,
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {import.meta.env.PROD && <script dangerouslySetInnerHTML={{ __html: TO_SITE_SCRIPT }} />}
        <ColorSchemeScript defaultColorScheme="dark" />
        <HeadContent />
      </head>
      <body>
        <MantineProvider theme={theme} cssVariablesResolver={cssVariablesResolver} defaultColorScheme="dark">
          {children}
        </MantineProvider>
        <Scripts />
      </body>
    </html>
  )
}
