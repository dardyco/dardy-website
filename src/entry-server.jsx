import React from 'react'
import { renderToString } from 'react-dom/server'
import { ROUTES, SITE } from './routes.jsx'

export { ROUTES, SITE }

export function render(route) {
  const { Component } = route
  return renderToString(
    <React.StrictMode>
      <Component />
    </React.StrictMode>,
  )
}
