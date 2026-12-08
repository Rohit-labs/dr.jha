import React from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import AppContent from './AppContent'
import { SeoContext } from './components/common/SEO'

export function render(url) {
  const seo = { current: null }
  const html = renderToString(
    <SeoContext.Provider value={seo}>
      <StaticRouter location={url}>
        <AppContent />
      </StaticRouter>
    </SeoContext.Provider>
  )

  return { html, seo: seo.current }
}
